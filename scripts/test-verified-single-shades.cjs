/* Ported verified single-shade Amazon ASINs (retired PRs #29/#30): present, unique, honest. */
const assert=require("node:assert/strict");
const {runtime}=require("./free-service-test-runtime.cjs");
const rt=runtime(),catalog=rt.load("data/products.ts").catalogProducts;
const mod=rt.load("data/verifiedSingleShades.ts");
const elig=rt.load("lib/shopEligibility.ts"),src=rt.load("lib/shadeEvidence.ts");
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
assert(!asins.includes("B09242GH8Q"),"Mismatched Bare Grape ASIN stays excluded");
assert(!catalog.some(p=>p.offers.some(o=>elig.amazonAsin(o)==="B09242GH8Q"&&elig.isVerifiedAmazonOffer(o))),"Bare Grape mismatch must not be verified");
for(const id of ["nyx-soft-milan","nyx-soft-copenhagen"]){
  const p=catalog.find(x=>x.id===id);
  assert(p.offers.some(o=>o.retailer==="amazon"&&elig.isVerifiedAmazonOffer(o)),"Existing shade must gain its verified offer: "+id);
}
assert(!catalog.some(p=>["nyx-soft-matte-milan","nyx-soft-matte-copenhagen"].includes(p.id)),"No duplicate Milan/Copenhagen records");
console.log("VERIFIED_SINGLE_SHADES_PASS ported_asins="+asins.length+" new_records="+mod.verifiedSingleShadeProducts.length);
