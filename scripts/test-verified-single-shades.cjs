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
for(const id of ["nyx-soft-milan","nyx-soft-copenhagen"]){
  const p=byId.get(id),v=elig.verifiedAmazonOffer(p);
  assert(v&&v.retailer==="amazon"&&v.id!==p.offers[0].id,"Precondition: Amazon offer is not offers[0] for "+id);
}
const wl=source("components/WishlistClient.tsx");
assert(!/p\.offers\[0\]/.test(wl),"Wishlist must not pick its destination by array position");
assert(/verifiedAmazonOffer\(p\)/.test(wl)&&/\/go\/\$\{offer\.id\}/.test(wl)&&/retailer:\s*r\b/.test(wl)&&/const r = offer\.retailer/.test(wl),"Wishlist link and logged retailer must come from the same verified offer");
const home=source("components/HomeClient.tsx");
assert(/\.filter\(p => p\.category === "makeup" && p\.colorHex && hasDocumentedSwatch\(p\)\)/.test(home),"Home match scoring must exclude non-documented (illustrative) colors");
const disc=rt.load("lib/colorDiscovery.ts");
for(const p of mod.verifiedSingleShadeProducts)assert.equal(disc.hasDocumentedSwatch(p),false,"Illustrative product must be excluded from home scoring: "+p.id);
const lbl=rt.load("lib/lipPackLabel.ts").lipPackLabel;
for(const p of mod.verifiedSingleShadeProducts.filter(x=>x.brand==="NYX"&&/Lip Cream/.test(x.name)))assert.notEqual(lbl(p),"BUTTER GLOSS","Not a Butter Gloss: "+p.name);
assert.equal(lbl(byId.get("nyx-soft-matte-zurich")),"SOFT MATTE");
assert.equal(lbl({brand:"NYX",name:"Butter Gloss · Tiramisu"}),"BUTTER GLOSS");
assert.equal(lbl({brand:"NYX",name:"Powder Puff Lippie Lip Cream · Will Power"}),"LIP COLOR");
assert(/lipPackLabel\(p\)/.test(source("components/ShopProductVisual.tsx"))&&!/"BUTTER GLOSS"/.test(source("components/ShopProductVisual.tsx")),"Packshot must use lipPackLabel");
console.log("VERIFIED_SINGLE_SHADES_PASS ported_asins="+asins.length+" new_records="+mod.verifiedSingleShadeProducts.length);
