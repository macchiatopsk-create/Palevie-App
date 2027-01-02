"use client";
import {useEffect,useMemo,useState} from "react";
import Link from "next/link";
import {catalogProducts} from "@/data/products";
import type {ProductOffer} from "@/lib/types";
import {loadProfile} from "@/lib/profile";
import {getToneProfile} from "@/lib/palettes";
import {loadSkinProfile,ingredientConflict,shouldReferToDoctor} from "@/lib/skincare";
import {loadStylePrefs,stylePieces,paletteFashionSections,STYLES,loadGarmentCats,loadStyleDetail,loadFitPref} from "@/lib/style";
import {loadWishlist,toggleProduct,productKey,isPieceSaved,type SavedItem,WISHLIST_EVENT} from "@/lib/wishlist";
import {toggleFashionItem} from "@/lib/fashionWishlist";
import {getVisitorId,track} from "@/lib/analytics";
import {NAV_ICON} from "./icons";
import {loadInterest,saveInterest,type Interest} from "@/lib/interest";
import {pushWishlistItem,removeWishlistItem} from "@/lib/cloudWishlist";
import ShadeDrape,{type DrapeShade} from "./ShadeDrape";
import VirtualMakeupTryOn from "./VirtualMakeupTryOn";
import {featuredShopOrder} from "@/lib/shopRanking";
import {preferredShopOffer,shopPurchaseOffers,visibleShopProducts} from "@/lib/shopEligibility";
import {loadDiscoveryPreferences,normalizeDiscovery,preferredDiscoveryColors,fashionPalette,shopReferenceColors,fashionSourceCopy,usablePaletteMood,DISCOVERY_EVENT} from "@/lib/discoveryPreferences";
import {COLOR_MOODS,hasDocumentedSwatch,swatchDistance,MAX_SWATCH_DISTANCE,isColorHex,isColorMood,type ColorMoodId} from "@/lib/colorDiscovery";
import {safeStorage} from "@/lib/safeStorage";
import {makeupTryOnArea} from "@/lib/tryOnEligibility";
import {isEstimatedShade} from "@/lib/shadeEvidence";
import ShopShadeSwatch from "./ShopShadeSwatch";
import ShopProductVisual from "./ShopProductVisual";
import styles from "./ShopClient.module.css";
import { offerMedium, outboundClickEvents } from "@/lib/offerLinks";
type Tab="all"|"beauty"|"lip"|"gloss"|"eyeshadow"|"blush"|"nail"|"highlighter"|"cushion"|"skincare"|"clothes";
function read<T>(fn:()=>T,fallback:T):T{try{return fn();}catch{return fallback;}}
function offerPriceLabel(offer:ProductOffer):string|null{
  if(offer.priceDisplayAuthorized!==true)return null;
  if(offer.priceLabel?.trim())return offer.priceLabel.trim();
  if(Number.isSafeInteger(offer.priceCents)&&offer.priceCents!==undefined&&offer.priceCents>=0){
    return new Intl.NumberFormat("en-US",{style:"currency",currency:offer.currency??"USD"}).format(offer.priceCents/100);
  }
  return null;
}
const shopCategory=(t:Tab)=>t==="clothes"?"fashion":t==="skincare"?"skincare":t==="all"?"all":"beauty";
const TAB_PARAMS=["all","clothes","beauty","skincare","lip","gloss","eyeshadow","blush","nail","highlighter","cushion"];
export default function ShopClient(){
  const shopProducts=useMemo(()=>visibleShopProducts(catalogProducts),[]);
  // Chunking avoids rendering hundreds of heavy SVG cards on a small phone.
  const [interest,setInterest]=useState<Interest|null>(null);
  const [visibleLimit,setVisibleLimit]=useState(54);
  const [tab,setTab]=useState<Tab>("all"),[qtext,setQtext]=useState(""),[brandFilter,setBrandFilter]=useState(""),[tryOnOnly,setTryOnOnly]=useState(false),[digitalOnly,setDigitalOnly]=useState(false);
  const [tryonProduct,setTryonProduct]=useState<string|null>(null),[draping,setDraping]=useState<string|null>(null);
  const [sort,setSort]=useState<"featured"|"match"|"brand"|"category">("featured"),[cols,setCols]=useState<1|2|3>(2),[menu,setMenu]=useState(false),[brandMenu,setBrandMenu]=useState(false),[ready,setReady]=useState(false);
  const [wl,setWl]=useState<SavedItem[]>([]),[paletteMood,setPaletteMood]=useState<ColorMoodId|null>(null),[preferences,setPreferences]=useState(()=>normalizeDiscovery(null));
  const brands=useMemo(()=>Array.from(new Set(shopProducts.map(p=>p.brand))).sort((a,b)=>a.localeCompare(b)),[shopProducts]);
  const documentedCount=useMemo(()=>shopProducts.filter(p=>hasDocumentedSwatch(p)&&Boolean(makeupTryOnArea(p))).length,[shopProducts]);
  useEffect(()=>{setVisibleLimit(54);},[tab,qtext,brandFilter,tryOnOnly,digitalOnly,sort]);
  const rawProfile=useMemo(()=>ready?loadProfile():null,[ready]);
  const profile=useMemo(()=>rawProfile?getToneProfile(rawProfile.primaryType):null,[rawProfile]);
  const skin=useMemo(()=>ready?read(loadSkinProfile,null):null,[ready]);
  const styleIds=useMemo(()=>{const x=ready?read(loadStylePrefs,[]):[];return Array.isArray(x)?x:[];},[ready]);
  const garmentCats=useMemo(()=>{const x=ready?read(loadGarmentCats,[]):[];return Array.isArray(x)?x:[];},[ready]);
  const styleDetail=useMemo(()=>ready?read(loadStyleDetail,undefined):undefined,[ready]);
  const fitPref=useMemo(()=>ready?read(loadFitPref,null):null,[ready]);
  const referenceColors=shopReferenceColors(preferences,paletteMood);
  const fashion=fashionPalette(preferences,paletteMood);
  useEffect(()=>{
    document.body.classList.add("h2-clean");setReady(true);setWl(loadWishlist());
    const saved=Number(safeStorage.getItem("palevie-shop-grid-cols"));if(saved===1||saved===2||saved===3)setCols(saved);
    const prefs=loadDiscoveryPreferences();setPreferences(prefs);
    const qs=new URLSearchParams(window.location.search),param=qs.get("tab"),pal=qs.get("palette");
    if(isColorMood(pal))setPaletteMood(pal);
    if(preferredDiscoveryColors(prefs).length||(isColorMood(pal)&&shopReferenceColors(prefs,pal).length))setSort("match");
    const savedInterest=read(loadInterest,null);
    setInterest(savedInterest);
    const initialTab:Tab=TAB_PARAMS.includes(param||"")?param as Tab:savedInterest==="skincare"?"skincare":savedInterest==="makeup"?"beauty":"all";
    setTab(initialTab);track("shop_viewed",{category:shopCategory(initialTab),tab:initialTab});
    const sync=()=>{setWl(loadWishlist());setPreferences(loadDiscoveryPreferences());};
    window.addEventListener(WISHLIST_EVENT,sync);window.addEventListener(DISCOVERY_EVENT,sync);window.addEventListener("storage",sync);
    return()=>{document.body.classList.remove("h2-clean");window.removeEventListener(WISHLIST_EVENT,sync);window.removeEventListener(DISCOVERY_EVENT,sync);window.removeEventListener("storage",sync);};
  },[]);
  function heart(id:string,name:string){const {items,saved}=toggleProduct(id),key=productKey(id);setWl(items);if(saved){const item=items.find(x=>x.id===key);if(item)void pushWishlistItem(item).catch(()=>{});}else void removeWishlistItem(key).catch(()=>{});const product=catalogProducts.find(p=>p.id===id);track(saved?"wishlist_added":"wishlist_removed",{label:name,category:product?(product.category==="makeup"?"beauty":product.category):shopCategory(tab),tab,surface:"shop"});}
  function toggleFashion(piece:Parameters<typeof toggleFashionItem>[0],style:Parameters<typeof toggleFashionItem>[1],toneId:string){const r=toggleFashionItem(piece,style,toneId);setWl(r.items);track(r.saved?"wishlist_added":"wishlist_removed",{label:piece.label,style,category:"fashion",surface:"shop_clothes"});}
  const items=shopProducts.filter(p=>tab==="all"||(tab==="beauty"?p.category==="makeup":tab==="skincare"?p.category==="skincare":tab==="cushion"?["cushion","concealer"].includes(p.subcategory):p.subcategory===tab)).filter(p=>!tryOnOnly||Boolean(makeupTryOnArea(p))).filter(p=>!digitalOnly||hasDocumentedSwatch(p)).filter(p=>!brandFilter||p.brand===brandFilter).filter(p=>!qtext||`${p.brand} ${p.name}`.toLowerCase().includes(qtext.toLowerCase())).map(p=>{
    let held:string|null=null;
    if(p.category==="skincare"&&skin){try{const conflict=ingredientConflict(skin,p.tags);if(conflict.blocked)held=conflict.reason||"Review your skin preferences before adding this product.";}catch{held="Your saved skin preferences could not be read. Please review your skin profile.";}}
    const distance=p.category==="makeup"&&hasDocumentedSwatch(p)&&referenceColors.length?Math.min(...referenceColors.map(hex=>swatchDistance(hex,p.colorHex!))):Number.POSITIVE_INFINITY;
    return {...p,held,distance,near:distance<=MAX_SWATCH_DISTANCE};
  });
  const heldBack=items.filter(p=>p.held),items2=items.filter(p=>!p.held),curated=featuredShopOrder(items2);
  const order=new Map(curated.map((p,i)=>[p.id,i]));
  const orderedShades=curated.filter(p=>p.category==="makeup")
    .sort((a,b)=>Number(isEstimatedShade(a))-Number(isEstimatedShade(b)));
  let shadeIndex=0;
  const defaultOrder=curated.map(p=>p.category==="makeup"?orderedShades[shadeIndex++]:p);
  const shown=sort==="featured"?defaultOrder:[...items2].sort((a,b)=>sort==="match"?(Number(b.near)-Number(a.near)||(a.near&&b.near?a.distance-b.distance:0)||(order.get(a.id)!-order.get(b.id)!)):sort==="brand"?a.brand.localeCompare(b.brand)||a.name.localeCompare(b.name):a.subcategory.localeCompare(b.subcategory)||a.name.localeCompare(b.name));
  const nearby=items2.filter(p=>p.near).length;
  const drapeProduct=draping?items2.find(p=>p.id===draping):null;
  const drapeOffer=drapeProduct?preferredShopOffer(drapeProduct):undefined;
  const drapeShades:DrapeShade[]=drapeProduct&&isColorHex(drapeProduct.colorHex)?[{label:"Product illustration",hex:drapeProduct.colorHex},...(referenceColors.length?referenceColors:profile?.colors??[]).slice(0,3).map((hex,i)=>({label:`Reference ${i+1}`,hex}))]:[];
  const chosenTryonProduct=tryonProduct?shopProducts.find(p=>p.id===tryonProduct):null;
  function href(offerId:string,surface="shop",medium:"affiliate"|"referral"="affiliate"){
    const params=new URLSearchParams({utm_source:surface,utm_medium:medium});if(ready)params.set("v",getVisitorId());if(profile)params.set("tone",profile.id);return `/go/${offerId}?${params}`;
  }
  const sortLabel=sort==="featured"?(tab==="skincare"?"K-Beauty first":"Featured"):sort==="match"?"Saved colors":sort==="brand"?"Brand":"Category";
  return <>
    {chosenTryonProduct&&<VirtualMakeupTryOn initialProduct={chosenTryonProduct} products={shopProducts.filter(p=>Boolean(makeupTryOnArea(p)))} onClose={()=>setTryonProduct(null)}/>}
    {drapeProduct&&drapeShades.length>0&&<ShadeDrape title={`${drapeProduct.brand} · ${drapeProduct.name}`} subtitle="Illustrative color comparison, not a personal-color accuracy score" shades={drapeShades} saved={wl.some(w=>w.id===productKey(drapeProduct.id))} onSave={()=>heart(drapeProduct.id,drapeProduct.name)} shopHref={drapeOffer?href(drapeOffer.id,"shade_drape",drapeOffer.retailer==="amazon"?"affiliate":"referral"):undefined} onShop={()=>{if(drapeOffer){track("shade_drape_shop_click",{product:drapeProduct.id});track("retailer_outbound_click",{retailer:drapeOffer.retailer,product:drapeProduct.id,category:drapeProduct.category==="makeup"?"beauty":drapeProduct.category,surface:"shade_drape"});if(drapeOffer.retailer==="amazon")track("affiliate_outbound_click",{retailer:"amazon",product:drapeProduct.id,category:"beauty",surface:"shade_drape"});}}} onClose={()=>setDraping(null)}/>}
    <div className="h2-top"><span className="h2-brand">Palevie</span><div className="h2-topbtns"><Link href="/wishlist" className="h2-ic" aria-label="My list">{NAV_ICON.heart}</Link><Link href="/account" className="h2-ic" aria-label="Account">{NAV_ICON.user}</Link></div></div>
    <details className={styles.preference}>
      <summary>Shopping preference</summary>
      <label>Start Shop with <select value={interest ?? ""} onChange={event=>{
        const value=event.target.value as Interest;
        saveInterest(value);
        setInterest(value);
        setTab(value==="skincare"?"skincare":value==="makeup"?"beauty":"all");
        const url=new URL(window.location.href);
        url.searchParams.delete("tab");
        window.history.replaceState(null,"",url.toString());
      }}>
        <option value="" disabled>Choose a preference</option>
        <option value="makeup">Color makeup</option>
        <option value="skincare">Skincare</option>
        <option value="both">Both</option>
      </select></label>
    </details>
    <div className="sh-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg><input aria-label="Search products, brands, or shades" value={qtext} onChange={e=>setQtext(e.target.value)} placeholder="Search products, brands, or shades"/></div>
    <div className="sh-pills">{([["all","All"],["clothes","Fashion"],["beauty","Beauty"],["lip","Lipstick"],["gloss","Gloss & oils"],["blush","Cheeks"],["eyeshadow","Eyes"],["highlighter","Glow"],["cushion","Base"],["nail","Nails"],["skincare","Skincare"]] as const).map(([key,label])=><button type="button" key={key} className={tab===key?"on":""} onClick={()=>{setTab(key);if(key==="skincare"||key==="clothes"||key==="nail"){setTryOnOnly(false);setDigitalOnly(false);}try{const u=new URL(window.location.href);u.searchParams.set("tab",key);window.history.replaceState(null,"",u.toString());}catch{}track("shop_category_selected",{category:shopCategory(key),tab:key,surface:"shop_filter"});}}>{label}</button>)}</div>
    {tab!=="clothes"&&<><div className="sh-brand-filter"><span className="sh-brand-filter-label">Brand</span><div className={`sh-brand-select${brandMenu?" open":""}`}><button type="button" className="sh-brand-select-trigger" aria-haspopup="listbox" aria-expanded={brandMenu} onClick={()=>setBrandMenu(v=>!v)}><span>{brandFilter||`All brands (${brands.length})`}</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5.5 7.5 4.5 4.5 4.5-4.5"/></svg></button>{brandMenu&&<div className="sh-brand-select-menu" role="listbox" aria-label="Choose brand"><button type="button" role="option" aria-selected={!brandFilter} className={!brandFilter?"selected":""} onClick={()=>{setBrandFilter("");setBrandMenu(false);}}><span className="sh-brand-dot all"/><span>All brands</span><small>{brands.length}</small></button>{brands.map((b,i)=><button type="button" role="option" aria-selected={brandFilter===b} className={brandFilter===b?"selected":""} key={b} onClick={()=>{setBrandFilter(b);setBrandMenu(false);}}><span className={`sh-brand-dot d${i%5}`}/><span>{b}</span>{brandFilter===b&&<b aria-hidden="true">✓</b>}</button>)}</div>}</div></div></>}
    {tab!=="clothes"&&tab!=="skincare"&&tab!=="nail"&&<div className={styles.tryOnFilterRow}>
      <button type="button" className={tryOnOnly?styles.filterActive:styles.filterButton} aria-pressed={tryOnOnly}
        onClick={()=>setTryOnOnly(v=>!v)}>
        ◎ {tryOnOnly?"Showing Try On items":"Only Try On items"} <span>→</span>
      </button>
      <button type="button" className={digitalOnly?styles.filterActive:styles.filterButton} aria-pressed={digitalOnly}
        onClick={()=>setDigitalOnly(v=>!v)}>
        ◇ Brand digital refs ({documentedCount})
      </button>
      
    </div>}
    {tab!=="clothes"&&<details className={styles.shopNotes} data-shop-notes>
      <summary>ⓘ Shade, retailer &amp; saved-color notes</summary>
      <div className={styles.shopNoteBody}>
        <p>Compare buying options and confirm final prices, shades and availability on each retailer site. Prices appear here only when authorized.</p>
        <p>Digital swatches, photographed swatches and brand descriptions are different screen references. None guarantee actual skin payoff.</p>
        <p>Curated browsing, not a bestseller or suitability ranking. All packaging artwork is independent illustration, not product photography. Brand digital swatches and Palevie conceptual tints are separately labeled.</p>
        {tab!=="skincare"&&(paletteMood||preferences.source)&&<div className={styles.savedNote}><strong>{paletteMood&&referenceColors.length?`${COLOR_MOODS[paletteMood].label} palette from your result`:preferences.source==="drape"?"Your saved draping choices":preferences.mood?`${COLOR_MOODS[preferences.mood].label} preferences`:"Your color preferences"}</strong><p>{referenceColors.length?(nearby?`${nearby} nearby documented digital swatches in these filters. Choose Saved colors to put them first; other products remain browseable.`:"No close documented swatches in these filters. We won't imply the remaining products are a color match."):"No color recommendations are active. Choose a mood or mark a draping color as better to guide browsing."}</p><Link href="/quiz">Edit color preferences →</Link></div>}
      </div>
    </details>}
    {!skin&&tab==="skincare"&&<div className="notice inline-notice">Add skin shopping preferences to screen product suggestions.</div>}
    {skin&&read(()=>shouldReferToDoctor(skin),false)&&<div className="h2-card sh-referral"><b>You told us a doctor is treating your skin</b><p>Follow their plan first. These are shopping preferences, not treatment advice.</p></div>}
    {heldBack.length>0&&<div className="h2-card sh-held"><b>{heldBack.length} products held back</b><ul>{heldBack.slice(0,4).map(p=><li key={p.id}><span>{p.brand} {p.name}</span><small>{p.held}</small></li>)}</ul></div>}
    {tab!=="clothes"&&<><div className="sh-tools"><span className="sh-count">{shown.length} items</span><div className="sh-dd"><button type="button" className="sh-dd-btn" aria-expanded={menu} onClick={()=>setMenu(m=>!m)}>Sort: {sortLabel} ▾</button>{menu&&<div className="sh-dd-menu">{(["featured","match","brand","category"] as const).map(key=><button type="button" key={key} className={sort===key?"on":""} onClick={()=>{setSort(key);setMenu(false);}}>{key==="featured"?(tab==="skincare"?"K-Beauty first":"Featured"):key==="match"?"Saved colors first":key==="brand"?"Brand A–Z":"Category"}</button>)}</div>}</div><div className="sh-cols" role="group" aria-label="Grid density">{([1,2,3] as const).map(n=><button type="button" key={n} className={cols===n?"on":""} aria-label={`${n} columns`} aria-pressed={cols===n} onClick={()=>{setCols(n);safeStorage.setItem("palevie-shop-grid-cols",String(n));}}><svg viewBox="0 0 20 20" aria-hidden="true">{Array.from({length:n*n},(_,i)=>{const cell=16/n;return <rect key={i} x={2+(i%n)*cell} y={2+Math.floor(i/n)*cell} width={cell-1} height={cell-1} rx="1"/>;})}</svg></button>)}</div></div></>}
    {tab!=="clothes"&&shown.length>0&&<p className={styles.swatchNote}>Drawings, not product photos. Colors marked ≈ are our estimate; the others come from the brand&apos;s own swatch.</p>}
    {tab==="clothes"?(usablePaletteMood(preferences,paletteMood)||!profile||!rawProfile?(fashion?(()=>{return <div className="clothes-wrap" data-mood-fashion><div className="h2-card clothes-palette-intro"><span className="eyebrow">Your fashion colors</span><h2>Start with {fashion.label}</h2><p>These outfit ideas use {fashionSourceCopy(fashion.source)}. They are style inspiration, not a color-season result or verified retailer listings.</p><div className="clothes-palette-swatches" aria-label="Suggested clothing colors">{fashion.colors.slice(0,6).map((c,i)=><i key={i} style={{background:c}} title={c}/>)}</div></div>{paletteFashionSections(fashion.colors,styleIds,garmentCats,styleDetail,fitPref).map(sec=><section key={sec.style} className="clothes-sec"><div className="eyebrow">{sec.saved?STYLES.find(x=>x.id===sec.style)?.name:"Everyday starters"} · {fashion.label}</div><div className="sp-grid">{sec.pieces.map(piece=>{const saved=isPieceSaved(wl,piece,sec.style);return <button type="button" key={piece.query+piece.colorKey} className={`sp-tile${saved?" on":""}`} onClick={()=>toggleFashion(piece,sec.style,fashion.toneId)}><span className="sp-swatch" style={{background:piece.hex}}><i>{piece.icon}</i></span><b>{piece.label}</b><span className="sp-heart">{saved?"♥":"♡"}</span></button>;})}</div></section>)}<p className="wg-disc">Want a palette matched to you? <Link href="/analyze">Choose a reference palette</Link>. Save ideas to <Link href="/wishlist">My list</Link>.</p></div>;})():<div className="beauty-card" style={{textAlign:"center",marginTop:14}}><div className="eyebrow">Clothes</div><h2>Choose a reference palette.</h2><p className="lede-small">Clothing ideas use a palette you choose, not a season diagnosed by the quick quiz.</p><Link className="button rose" href="/analyze">Choose a reference palette</Link></div>):<div className="clothes-wrap"><div className="h2-card clothes-palette-intro"><span className="eyebrow">Your fashion colors</span><h2>Wear your {profile.name} reference palette</h2><p>Start with shades near your face: tops, scarves and outer layers. These are outfit ideas to explore, not verified retailer listings.</p><div className="clothes-palette-swatches" aria-label="Suggested clothing colors">{profile.colors.slice(0,6).map((c,i)=><i key={i} style={{background:c}} title={c}/>)}</div></div>{styleIds.length===0&&<div className="h2-card clothes-starter-intro"><b>Everyday outfit ideas, ready to explore</b><p>No extra quiz needed. Save the pieces you like, or personalize your favorite silhouettes.</p><Link href="/quiz?tab=style">Personalize my style ↗</Link></div>}{(styleIds.length?styleIds:(["casual"] as const)).map(sid=><section key={sid} className="clothes-sec"><div className="eyebrow">{styleIds.length?STYLES.find(x=>x.id===sid)?.name:"Everyday starters"} · {profile.name} reference palette</div><div className="sp-grid">{read(()=>stylePieces(rawProfile.primaryType,sid,garmentCats.length?garmentCats:undefined,styleDetail,fitPref),[]).map(piece=>{const saved=isPieceSaved(wl,piece,sid);return <button type="button" key={piece.query} className={`sp-tile${saved?" on":""}`} onClick={()=>toggleFashion(piece,sid,rawProfile.primaryType)}><span className="sp-swatch" style={{background:piece.hex}}><i>{piece.icon}</i></span><b>{piece.label}</b><span className="sp-heart">{saved?"♥":"♡"}</span></button>;})}</div></section>)}<p className="wg-disc">Save ideas to <Link href="/wishlist">My list</Link> to browse their searches later.</p></div>):<div className={`shop-grid shop-grid-compact ${cols===3?"c3":cols===1?"c1":""}`}>{shown.slice(0,visibleLimit).map(p=>{
      const purchaseOffers=shopPurchaseOffers(p),primaryOffer=purchaseOffers[0];
      if(!primaryOffer)return null;
      const offerHref=(o:ProductOffer)=>href(o.id,"shop_"+o.retailer,offerMedium(o.retailer));
      const primaryUrl=offerHref(primaryOffer);
      const saved=wl.some(w=>w.id===productKey(p.id));
      const outbound=(retailer:string)=>outboundClickEvents(retailer).forEach(ev=>track(ev,{
        retailer,product:p.id,category:p.category==="makeup"?"beauty":p.category,surface:"shop_compare"
      }));
      return <article className="shop-card" key={p.id}>
        <div className="shop-art shop-square">
          <a className="sh-card-image-link" href={primaryUrl} target="_blank" rel={primaryOffer.retailer==="amazon"?"nofollow sponsored noopener noreferrer":"noopener noreferrer"} onClick={()=>outbound(primaryOffer.retailer)} aria-describedby={isEstimatedShade(p) ? `estimated-${p.id}` : undefined} aria-label={`View ${p.brand} ${p.name} at ${primaryOffer.retailer==="official"?p.brand+" official store":primaryOffer.retailer==="target"?"Target":"Amazon"}`}>
            {p.category==="makeup" ? <ShopShadeSwatch product={p} /> : <span className="sh-product-visual" aria-hidden="true"><ShopProductVisual product={p}/></span>}
          </a>
          <button type="button" className={`shop-heart${saved?" on":""}`} aria-label={`Save ${p.name}`} aria-pressed={saved} onClick={()=>heart(p.id,p.name)}><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 20.4S3.6 15.2 3.6 9.9A4.3 4.3 0 0 1 12 8.1a4.3 4.3 0 0 1 8.4 1.8c0 5.3-8.4 10.5-8.4 10.5z"/></svg></button>
          {p.sponsored&&<b className="sponsored-badge">Sponsored</b>}
        </div>
        <div className="sh-meta">
          <b className="sh-brand">{p.brand}</b>
          <a className="sh-product-name" href={primaryUrl} target="_blank" rel={primaryOffer.retailer==="amazon"?"nofollow sponsored noopener noreferrer":"noopener noreferrer"} onClick={()=>outbound(primaryOffer.retailer)}>{p.name}</a>
          <div className="sh-card-mini-actions">{makeupTryOnArea(p)&&<button type="button" className={styles.tryOnButton} aria-label={`Try ${p.brand} ${p.name} with the virtual camera`} onClick={()=>setTryonProduct(p.id)}>◎ Try On</button>}{isColorHex(p.colorHex)&&<button type="button" onClick={()=>setDraping(p.id)}>Compare shade</button>}</div>
          <div className="sh-where-buy">
            <span className="sh-where-label">Where to buy</span>
            {purchaseOffers.map(o=>{
              const label=o.retailer==="official"?"Official store":o.retailer==="target"?"Target":"Amazon";
              const price=offerPriceLabel(o);
              return <a key={o.id} className={"sh-where-"+o.retailer} href={offerHref(o)} target="_blank" rel={o.retailer==="amazon"?"nofollow sponsored noopener noreferrer":"noopener noreferrer"} onClick={()=>outbound(o.retailer)}>
                <span>{label}</span><b>{price||(o.retailer==="amazon"?"Check price":o.exactShade?"View shade":p.category==="makeup"?"Choose shade":"View item")}</b><i aria-hidden="true">↗</i>
              </a>;
            })}
          </div>
        </div>
      </article>;
    })}{shown.length>visibleLimit&&<div className="sh-load-more">
      <span>Showing {Math.min(visibleLimit,shown.length)} of {shown.length} products</span>
      <button type="button" onClick={()=>setVisibleLimit(v=>Math.min(v+54,shown.length))}>Load more products ↓</button>
    </div>}{shown.length===0&&<p className="sh-empty-state">No products match these filters. Try another brand or category.</p>}</div>}
    <p className="affiliate-disclosure"><strong>Disclosure:</strong> Some retailer links may be affiliate links. Amazon links contain an Associate tag; Palevie earns from qualifying Amazon purchases. Official-store and Target links listed here are non-affiliate referrals. Final prices, shades and availability are confirmed at each retailer. No stored Amazon prices are displayed. Digital colors are illustrative, not product photographs or guaranteed matches.</p>
  </>;
}
