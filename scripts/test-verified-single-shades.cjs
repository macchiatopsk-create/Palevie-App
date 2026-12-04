/* Ported verified single-shade Amazon ASINs (retired PRs #29/#30): present, unique, honest. */
const assert=require("node:assert/strict");
const {runtime}=require("./free-service-test-runtime.cjs");
const rt=runtime(),catalog=rt.load("data/products.ts").catalogProducts;
const mod=rt.load("data/verifiedSingleShades.ts");
const elig=rt.load("lib/shopEligibility.ts"),src=rt.load("lib/shadeEvidence.ts");
// Independent expected productId -> ASIN, copied from the retired PR branches
// (catalog/weak-tone-shades-20261007, catalog/verified-shade-expansion-20261007 data/products.ts).
// Deliberately NOT derived from the module under test.
const EXPECTED_NEW_ASINS={
  "nyx-soft-matte-zurich":"B00IAJZZO4",
  "nyx-soft-matte-budapest":"B019YUECNC",
  "nyx-soft-matte-london":"B004LXHEX8",
  "nyx-soft-matte-cannes":"B00IAKBG82",
  "nyx-soft-matte-stockholm":"B004LXJO68",
  "nyx-soft-matte-abu-dhabi":"B004LXJOEK",
  "nyx-soft-matte-monte-carlo":"B004LXKVQU",
  "maybelline-super-stay-matte-ink-mover":"B07W59CNXQ",
  "maybelline-super-stay-matte-ink-seductress":"B074VFRLPF",
  "maybelline-super-stay-matte-ink-pioneer":"B06XDZFGWY",
  "elf-bahamas":"B08T79Q8VF",
  "elf-bora-bora":"B08T7CY6JC",
  "elf-caribbean":"B0985MMG9N",
  "elf-bali":"B08T7FGVXD",
  "elf-turks-and-caicos":"B08T7CQ45X",
  "elf-fiji":"B096N5YZ3H",
  "elf-maldives":"B08T7D159C",
  "elf-dusty-rose":"B0CPFYGNR7",
  "elf-suave-mauve":"B0CPFWZN2Y",
  "elf-cheeky-lychee":"B0DFMX5LDT",
  "elf-peach-perfect":"B0CPFXYL97",
  "nyx-lip-lingerie-xxl-pink-hit":"B08WBMCQHS",
  "nyx-liquid-suede-run-the-world":"B01GBVACC2",
  "nyx-powder-puff-will-power":"B07KBJWMNW",
  "nyx-shout-loud-emotion":"B0861NKXM5",
  "elf-camo-bold-faced-lilac":"B0DFMXLWN2",
  "loreal-miss-magenta":"B00EIA4JA0",
  "clinique-punch-pop-shine":"B0CVBCKLPD",
  "nyx-liquid-suede-amethyst":"B013S18G3A",
  "elf-plum-intended":"B0GVGD8KF1",
  "elf-pinky-promise":"B0054KM1FS",
  "elf-comin-in-hot-pink":"B0CPFX8Z72",
};
const EXPECTED_EXISTING_ASINS={ // current catalog id -> ASIN (old PR ids nyx-soft-matte-milan / nyx-soft-matte-copenhagen)
  "nyx-soft-milan":"B004LXHF4Q",
  "nyx-soft-copenhagen":"B07B4QVRCH",
};
const asins=mod.PORTED_VERIFIED_ASINS;
assert.equal(asins.length,34,"32 new records + 2 offers on existing records");
assert.equal(new Set(asins).size,asins.length,"Ported ASINs must be unique");
const owners=new Map();
for(const p of catalog)for(const o of p.offers){
  const a=elig.amazonAsin(o);if(!a)continue;
  owners.set(a,[...(owners.get(a)||[]),p.id]);
}
const all={get:a=>{const o=owners.get(a)||[];assert.equal(o.length,1,"Ported ASIN must belong to exactly one product: "+a+" "+o);return o[0];}};
for(const a of asins){
  const id=all.get(a);assert(id,"Ported ASIN missing from catalog: "+a);
  const offer=catalog.find(p=>p.id===id).offers.find(o=>elig.amazonAsin(o)===a);
  assert(elig.isVerifiedAmazonOffer(offer),"Ported ASIN must be a verified direct offer: "+a);
  assert(!offer.priceLabel&&!offer.priceCents,"No hardcoded price: "+a);
}
for(const p of mod.verifiedSingleShadeProducts){
  assert.equal(src.shadeEvidence(p),"illustrative","Approximate colors must not claim brand swatch evidence: "+p.id);
  assert(!p.tags.includes("brand-digital-swatch"));
}
/* Each shade must map to its own independently recorded ASIN (catches swapped links). */
const byId=new Map(catalog.map(p=>[p.id,p]));
const amazonAsinsOf=p=>p.offers.filter(o=>o.retailer==="amazon").map(o=>elig.amazonAsin(o));
assert.equal(Object.keys(EXPECTED_NEW_ASINS).length,32);
for(const [id,asin] of Object.entries({...EXPECTED_NEW_ASINS,...EXPECTED_EXISTING_ASINS})){
  const p=byId.get(id);assert(p,"Expected product missing: "+id);
  assert(amazonAsinsOf(p).includes(asin),"Wrong/missing ASIN for "+id+": expected "+asin+" got "+amazonAsinsOf(p));
}
assert.equal(JSON.stringify(Array.from(mod.verifiedSingleShadeProducts,p=>p.id).sort()),JSON.stringify(Object.keys(EXPECTED_NEW_ASINS).sort()),"New record ids must match the expected table");
/* Catalog conventions: shared brand key, " · " name separator (try-on button label), exact-shade links. */
const brands=new Set(catalog.filter(p=>!(p.id in EXPECTED_NEW_ASINS)).map(p=>p.brand));
for(const p of mod.verifiedSingleShadeProducts){
  if(/^NYX/i.test(p.brand))assert.equal(p.brand,"NYX","NYX products must use the existing brand key: "+p.id);
  else assert(brands.has(p.brand)||["L’Oréal Paris","Clinique"].includes(p.brand),"Brand must match an existing catalog brand key: "+p.brand);
  const shade=p.name.split(" · ").slice(-1)[0];
  assert(p.name.includes(" · ")&&shade.length>0&&shade!==p.name&&shade.length<=30,"Name must use ' · ' so try-on shows the shade name: "+p.name);
  for(const o of p.offers)assert.strictEqual(o.exactShade,true,"Single-shade link must set exactShade: "+p.id);
}
assert(!asins.includes("B09242GH8Q"),"Mismatched Bare Grape ASIN stays excluded");
assert(!catalog.some(p=>p.offers.some(o=>elig.amazonAsin(o)==="B09242GH8Q"&&elig.isVerifiedAmazonOffer(o))),"Bare Grape mismatch must not be verified");
for(const id of ["nyx-soft-milan","nyx-soft-copenhagen"]){
  const p=catalog.find(x=>x.id===id);
  assert(p.offers.some(o=>o.retailer==="amazon"&&elig.isVerifiedAmazonOffer(o)),"Existing shade must gain its verified offer: "+id);
  assert(p.offers.filter(o=>o.retailer==="amazon"&&elig.amazonAsin(o)===EXPECTED_EXISTING_ASINS[id]).every(o=>o.exactShade===true),"Existing shade's direct Amazon offer must set exactShade: "+id);
}
assert(!catalog.some(p=>["nyx-soft-matte-milan","nyx-soft-matte-copenhagen"].includes(p.id)),"No duplicate Milan/Copenhagen records");
/* PR #103 recheck: wishlist destination, home match scoring, packshot label. */
const {source}=require("./free-service-test-runtime.cjs");
/* Wishlist destination: synthetic offers, independent of real catalog array order. */
const mk=(o)=>({id:o.id,productId:"t",retailer:o.retailer,url:o.url,affiliateReady:o.retailer==="amazon"?true:undefined,reviewedDirect:o.retailer==="official"?true:undefined});
const AMZ=mk({id:"t-amz",retailer:"amazon",url:"https://www.amazon.com/dp/B000000001"});
const OFF=mk({id:"t-off",retailer:"official",url:"https://www.nyxcosmetics.com/lip/soft-matte/prague.html"});
const synth=offers=>({id:"t",offers});
assert.equal(elig.wishlistOffer(synth([OFF,AMZ])).id,"t-amz","Amazon preferred when official is listed first");
assert.equal(elig.wishlistOffer(synth([AMZ,OFF])).id,"t-amz","Amazon preferred when Amazon is listed first");
assert.equal(elig.wishlistOffer(synth([OFF])).id,"t-off","Falls back to reviewed official offer when no verified Amazon offer");
assert.equal(elig.wishlistOffer(synth([OFF])).retailer,"official");
assert.equal(elig.wishlistOffer(synth([])),undefined);
/* Real catalog: product <-> ASIN only. Products with only a reviewed official offer keep a buy path (NYX Prague). */
for(const id of ["nyx-soft-milan","nyx-soft-copenhagen"])assert.equal(elig.wishlistOffer(byId.get(id)).retailer,"amazon","Verified Amazon offer wins for "+id);
const noAmz=catalog.filter(p=>!elig.verifiedAmazonOffer(p)&&elig.preferredShopOffer(p));
assert(noAmz.length>0,"Precondition: catalog has products buyable without Amazon");
for(const p of noAmz){const o=elig.wishlistOffer(p);assert(o&&o.id===elig.preferredShopOffer(p).id,"Wishlist must keep a buy path: "+p.id);}
const prague=catalog.find(p=>/Soft Matte Lip Cream · Prague/.test(p.name));
assert(prague&&elig.wishlistOffer(prague)&&elig.wishlistOffer(prague).retailer==="official","NYX Prague keeps its reviewed official link");
const wl=source("components/WishlistClient.tsx");
assert(!/p\.offers\[0\]/.test(wl),"Wishlist must not pick its destination by array position");
assert(/wishlistOffer\(p\)/.test(wl)&&!/verifiedAmazonOffer/.test(wl)&&/\/go\/\$\{offer\.id\}/.test(wl)&&/const r = offer\.retailer/.test(wl)&&/retailer:\s*r\b/.test(wl),"Wishlist link, label and logged retailer must come from the same chosen offer");
assert(/retailers\[r\]\.name/.test(wl)&&!/Shop on Amazon/.test(wl)&&/r === "amazon" \? "Shop on " : "Shop at "/.test(wl),"Button label must name the real retailer");
/* Home picks: no clear glosses, one card per ASIN. */
const homeLib=rt.load("lib/homePicks.ts"),pal=rt.load("lib/palettes.ts"),shade=rt.load("lib/shadeEvidence.ts");
const clear=catalog.find(p=>p.id&&/Glow Reviver Lip Oil · Crystal Clear/.test(p.name));
assert(clear&&shade.isClearGloss(clear),"Precondition: Crystal Clear is a clear gloss");
for(const tid of ["spring-light","winter-cool"])for(const brands of [undefined,["e.l.f."]]){
  const tone=pal.getToneProfile(tid),all=homeLib.homeMatchPicks(catalog,tone,brands,10000);
  assert(all.length>6);
  assert(!all.some(x=>shade.isClearGloss(x.p)),"Home must not score clear glosses: "+tid);
  assert(all.every(x=>rt.load("lib/colorDiscovery.ts").hasDocumentedSwatch(x.p)),"Every home pick must have a documented swatch: "+tid);
  const seen=new Set();
  for(const x of homeLib.homeMatchPicks(catalog,tone,brands,6))for(const o of x.p.offers){const a=elig.amazonAsin(o);if(!a)continue;assert(!seen.has(a),"Duplicate ASIN in home picks: "+a+" "+tid);seen.add(a);}
  assert.equal(homeLib.homeMatchPicks(catalog,tone,brands,6).length,6,"Still fills six picks after dedupe");
}
const dupTone=pal.getToneProfile("winter-cool");
assert(homeLib.homeMatchPicks(catalog,dupTone,undefined,10000).filter(x=>x.p.id==="elf-lipoil-rose"||x.p.id==="elf-oil-03").length<=1,"Rose Envy must appear once");
for(const n of [0,-1,0.5,NaN])assert.equal(homeLib.homeMatchPicks(catalog,dupTone,undefined,n).length,0,"count "+n+" returns no picks");
assert.equal(homeLib.homeMatchPicks(catalog,dupTone,undefined,2.9).length,2,"Fractional count floors");
assert.equal(homeLib.homeMatchPicks(catalog,dupTone,undefined,1).length,1);
/* Wishlist outbound attribution: every click is a retailer click; only Amazon is affiliate. */
const links=rt.load("lib/offerLinks.ts");
assert.equal(links.offerMedium("amazon"),"affiliate");
for(const r of ["official","target"])assert.equal(links.offerMedium(r),"referral");
assert.equal(links.outboundClickEvents("amazon").join(),["retailer_outbound_click","affiliate_outbound_click"].join());
for(const r of ["official","target"])assert.equal(links.outboundClickEvents(r).join(),["retailer_outbound_click"].join());
const wl2=source("components/WishlistClient.tsx"),shop=source("components/ShopClient.tsx");
assert(/utm_medium: offerMedium\(r\)/.test(wl2)&&/outboundClickEvents\(r\)/.test(wl2)&&!/"affiliate_outbound_click", \{ retailer: r, product/.test(wl2)&&!/utm_medium: "affiliate"/.test(wl2),"Wishlist product link must use offerMedium/outboundClickEvents");
assert(/outboundClickEvents\(retailer\)/.test(shop)&&/offerMedium\(o\.retailer\)/.test(shop),"Shop uses the shared attribution helpers");
const rarePinch=byId.get("rare-pinch-03");
assert(rarePinch&&elig.wishlistOffer(rarePinch)&&elig.wishlistOffer(rarePinch).retailer==="official","Precondition: rare-pinch-03 resolves to official store");
assert.equal(links.offerMedium(elig.wishlistOffer(rarePinch).retailer),"referral");
/* Estimated total uses the card's offer, not offers[0]. */
const OFFx=Object.assign({},OFF,{priceCents:1100,priceLabel:"$11"}),AMZx=Object.assign({},AMZ,{priceCents:800,priceLabel:"$8"});
for(const offers of [[OFFx,AMZx],[AMZx,OFFx]]){const tp=synth(offers);assert.equal(elig.wishlistOffer(tp).priceCents,800);assert.equal(elig.wishlistTotalCents([tp]),800,"Total must equal the displayed offer price");}
assert(/wishlistTotalCents\(/.test(wl2)&&!/offers\?\.\[0\]/.test(wl2),"Wishlist total must use the card offer");
const home=source("components/HomeClient.tsx");
assert(/homeMatchPicks\(catalogProducts, tone, makeupPrefs\?\.brands\)/.test(home),"Home must rank through homeMatchPicks");
const disc=rt.load("lib/colorDiscovery.ts");
for(const p of mod.verifiedSingleShadeProducts)assert.equal(disc.hasDocumentedSwatch(p),false,"Illustrative product must be excluded from home scoring: "+p.id);
const lbl=rt.load("lib/lipPackLabel.ts").lipPackLabel;
for(const p of mod.verifiedSingleShadeProducts.filter(x=>x.brand==="NYX"&&/Lip Cream/.test(x.name)))assert.notEqual(lbl(p),"BUTTER GLOSS","Not a Butter Gloss: "+p.name);
assert.equal(lbl(byId.get("nyx-soft-matte-zurich")),"SOFT MATTE");
assert.equal(lbl({brand:"NYX",name:"Butter Gloss · Tiramisu"}),"BUTTER GLOSS");
assert.equal(lbl({brand:"NYX",name:"Powder Puff Lippie Lip Cream · Will Power"}),"LIP COLOR");
assert(/lipPackLabel\(p\)/.test(source("components/ShopProductVisual.tsx"))&&!/"BUTTER GLOSS"/.test(source("components/ShopProductVisual.tsx")),"Packshot must use lipPackLabel");
console.log("VERIFIED_SINGLE_SHADES_PASS ported_asins="+asins.length+" new_records="+mod.verifiedSingleShadeProducts.length);
