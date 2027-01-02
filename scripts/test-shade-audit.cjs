/* Audit screen color provenance against recorded brand reference fixtures.
 * Offline and repeatable: NO claim to physical/on-skin colorimetric accuracy.
 */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {runtime}=require("./free-service-test-runtime.cjs");
const rt=runtime(),catalog=rt.load("data/products.ts").catalogProducts;
const refs=rt.load("data/verifiedShadeColors.ts").verifiedShadeColors;
const color=rt.load("lib/colorDiscovery.ts"),src=rt.load("lib/shadeEvidence.ts");
const brandDescriptions=rt.load("data/brandDescribedHues.ts").BRAND_DESCRIBED_HUES;
const measured=rt.load("data/rareBeautyPixelReferences.ts").RARE_BEAUTY_PIXEL_REFERENCES;
const meritPhotos=rt.load("data/meritPhotoSwatches.ts").MERIT_PHOTO_SWATCHES;
const finderMod=rt.load("data/verifiedFinderShades.ts");
const finderRefs=finderMod.VERIFIED_FINDER_REFS;
const finderPromoted={...finderMod.VERIFIED_GLOSSIER_CLOUD_PAINT_SWATCHES,...finderMod.VERIFIED_RARE_BOUNCY_SWATCHES};
const eligible=rt.load("lib/shopEligibility.ts"),studio=fs.readFileSync(path.resolve(__dirname,"../components/VirtualMakeupTryOn.tsx"),"utf8");
const shop=fs.readFileSync(path.resolve(__dirname,"../components/ShopClient.tsx"),"utf8");
const products=eligible.visibleShopProducts(catalog),tryOn=products.filter(p=>rt.load("lib/tryOnEligibility.ts").makeupTryOnArea(p));
const indexed=new Map(catalog.map(p=>[p.id,p]));
const aliases={"elf-lipoil-rose":"elf-oil-03","rare-pinch-joy":"rare-pinch-09"};
assert.equal(Object.keys(refs).length,54,"46 original digital swatches plus 8 validated lip-oil image samples must remain intact");
for(const [id,ref] of Object.entries(refs)){
 const p=indexed.get(id);assert(p,"Missing brand swatch product: "+id);
 assert.equal(p.colorHex,ref.hex,"Brand swatch color changed without source: "+id);
 assert(p.name.toLowerCase().includes(ref.shade.toLowerCase()),"Swatch shade name mismatch: "+id);
 assert(p.tags.includes("brand-digital-swatch"),"Brand digital swatch flag missing: "+id);
 assert(p.tags.includes("shade-source:"+ref.source),"Brand swatch URL mismatch: "+id);
 assert.equal(src.shadeEvidence(p),"brand-digital");
}
for(const [seedId,sourceId] of Object.entries(aliases)){
 const p=indexed.get(seedId),ref=refs[sourceId];
 assert(p&&ref,"Alias missing");
 assert.equal(p.colorHex,ref.hex,"Duplicate real-world shade must have same digital reference: "+seedId);
 assert.equal(src.shadeEvidence(p),"brand-digital");
}
const digital=tryOn.filter(p=>src.shadeEvidence(p)==="brand-digital");
const described=tryOn.filter(p=>src.shadeEvidence(p)==="brand-described");
const photos=tryOn.filter(p=>src.shadeEvidence(p)==="brand-photo");
assert.equal(Object.keys(brandDescriptions).length,23,"Official descriptions require individual review");
assert.equal(described.length,8,"Six pearlescent blushes and two remaining prose-only shades stay brand-described after Glossier Cloud Paint CSS promotion");
assert.equal(photos.length,5,"Only five reviewed MERIT photo screen samples are applied");
for(const [id,record] of Object.entries(brandDescriptions)){
 const p=indexed.get(id);assert(p,"Unknown described product: "+id);
 assert.equal(p.name.split(" · ").at(-1),record.shade,"Different shade name vs official descriptor: "+id);
 assert(record.description.trim()&&record.source.startsWith("https://"),"Missing provenance: "+id);
 if(measured[id]&&id.startsWith("rare-lip-oil-")){
   assert.equal(p.colorHex,measured[id].hex,"Sampled digital swatch not applied: "+id);
   assert.equal(src.shadeEvidence(p),"brand-digital");
   assert(color.hasDocumentedSwatch(p),"Only measured shade pixels qualify as digital swatch evidence");
   assert(p.tags.includes("shade-source:"+measured[id].source),"Sampled swatch source URL missing: "+id);
 }else if(meritPhotos[id]?.applied){
   assert.equal(p.colorHex,meritPhotos[id].hex,"MERIT photo swatch RGB not used: "+id);
   assert.equal(src.shadeEvidence(p),"brand-photo","Photo must retain its own evidence tier");
   assert(!color.hasDocumentedSwatch(p),"Photo is not eligible for flat brand-digital color matching");
   assert(p.tags.includes("shade-source:"+meritPhotos[id].source),"Photo source URL missing: "+id);
 }else if(finderPromoted[id]){
   assert.equal(p.colorHex,finderPromoted[id].hex,"Verified CSS/PNG promotion not applied: "+id);
   assert.equal(src.shadeEvidence(p),"brand-digital");
   assert(p.tags.includes("shade-source:"+finderPromoted[id].source),"Promotion source URL missing: "+id);
   assert(p.tags.includes("shade-recorded-on:"+finderPromoted[id].recordedOn),"Promotion date missing: "+id);
 }else{
   assert.equal(p.colorHex,record.illustrativeHex,"Brand-description estimate not applied: "+id);
   assert.equal(src.shadeEvidence(p),"brand-described");
   assert(!color.hasDocumentedSwatch(p),"Brand prose alone never qualifies as a digital swatch");
   assert(p.tags.includes("brand-description-source:"+record.source),"Brand description URL missing");
 }
}
assert.equal(Object.values(brandDescriptions).filter(r=>r.officialSwatchAsset).length,14,"Rare Beauty image sources must remain traceable");
assert.equal(Object.keys(measured).length,14,"Exactly 14 Rare Beauty swatches were sampled");
assert.equal(Object.keys(finderRefs).length,235,"235 verified finder swatches recorded");
for(const [id,ref] of Object.entries(finderRefs)){
 const p=indexed.get(id);assert(p,"Missing finder product: "+id);
 assert.equal(p.colorHex,ref.hex,"Finder swatch color mismatch: "+id);
 assert.equal(src.shadeEvidence(p),"brand-digital","Finder swatch must be brand-digital: "+id);
 assert(p.tags.includes("shade-source:"+ref.source),"Finder source URL missing: "+id);
 assert(p.tags.includes("shade-recorded-on:"+ref.recordedOn),"Finder date missing: "+id);
 assert(eligible.shopPurchaseOffers(p).length>0,"Finder product needs reviewed retailer link: "+id);
}
assert.notEqual(indexed.get("elf-oil-08").colorHex,indexed.get("elf-oil-10").colorHex,"Money Mauve and Hot as Fudge must have distinct re-read colors");

assert.equal(digital.length,56+Object.keys(finderRefs).length,"56 prior digital swatches + 235 verified finder swatches");
assert(tryOn.length>=416,"Previously released Try On items must be preserved");
for(const p of tryOn){
 assert(["brand-digital","brand-photo","brand-described","illustrative"].includes(src.shadeEvidence(p)));
 assert.equal(color.hasDocumentedSwatch(p),src.shadeEvidence(p)==="brand-digital","Color recommendation gate must use same provenance");
}
assert(src.isClearGloss(indexed.get("elf-oil-07")),"e.l.f. Crystal Clear must not pigment lips");
assert(src.isClearGloss(indexed.get("nyx-bg-31")),"NYX Sugar Glass must not pigment lips");
assert(!src.isClearGloss(indexed.get("elf-oil-03")),"Rose Envy is a pigmented shade");
assert(studio.includes("drawClearGloss(ctx,pts,w,h"),"Clear lip gloss must render shine without arbitrary gray pigment");
assert(studio.includes("styles.clearSwatch"),"Try On clear gloss color chip must visually indicate transparency");
const shopSwatch=fs.readFileSync(path.resolve(__dirname,'../components/ShopShadeSwatch.tsx'),'utf8');
assert(shopSwatch.includes('clear ? undefined'),"Shop clear gloss chip must show transparency instead of invented pigment");

assert(studio.includes("hasDocumentedSwatch(current)"),"Studio must distinguish on-screen brand reference from conceptual color");
assert(studio.includes("Brand digital refs only"),"User must be able to filter to source-backed references");
assert(studio.includes('current&&<small className={styles.retailNote}>'),"Every selected cosmetic, even with exact retailer URL, requires an accuracy caveat");
assert(shop.includes("Brand digital refs"),"Shop reference filter missing");
assert(shopSwatch.includes('aria-label="Estimated shade color"'),"Approximate-card label missing");
const mega=rt.load("data/megaCatalog.ts");
assert.equal(mega.approxPreviewHex("Strawberry Sprinkles"),"#D58BA4","Strawberry must not inherit generic dark berry");
assert.equal(mega.approxPreviewHex("Blueberry Jelly"),"#813951","Berry hues still work when appropriate");
assert.equal(indexed.get("fenty-gloss-04").colorHex,"#D89FAD","The exact Fu$y shade key must survive editing");
assert.equal(indexed.get("laneige-glaze-06").colorHex,"#A95370","Raspberry Jam must retain an illustrative shade");

assert(indexed.get("clio-concealer-05").name.includes("3.5 Vanila"),"Concealer name must match retailer listing");
for(const id of ["cp-shock-02","cp-shock-04","cp-shadow-01"]){
 const p=indexed.get(id),offer=p?.offers.find(o=>o.retailer==="official");
 assert(offer&&offer.url==="https://colourpop.com/collections/super-shock-shadow-singles","A variant cannot default shoppers to an unrelated DGAF shade: "+id);
}
const {ADDITIONAL_ILLUSTRATIVE_TINTS:concepts}=rt.load("data/tryOnShadePalette.ts");
for(const [id,hex] of Object.entries({
 "nyx-bg-05":"#BE78A7", "nyx-bg-12":"#7A4359", "nyx-bg-18":"#D852A1",
 "nyx-bg-22":"#B9A1CC", "nyx-bg-23":"#DDB19A", "nyx-bg-34":"#E4A18C",
 "nyx-bg-35":"#D58B50", "nyx-bg-37":"#D64D98", "nyx-bg-38":"#BA694E",
 "nyx-bg-39":"#A64B64", "nyx-bg-40":"#6C473C",
}))assert.equal(concepts[id],hex,"NYX color-name family description mismatch: "+id);
console.log("SHADE_AUDIT_PASS total="+catalog.length+" tryon="+tryOn.length+" source_backed_digital="+digital.length+" applied_measured=8 held_powder_samples=6 total_samples="+Object.keys(measured).length+" brand_photo_estimated="+photos.length+" brand_described_estimated="+described.length+" conceptual_other="+(tryOn.length-digital.length-photos.length-described.length)+" clear_formulas=2 official_name_links=3");
