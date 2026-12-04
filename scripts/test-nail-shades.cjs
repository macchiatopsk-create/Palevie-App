const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { runtime } = require("./free-service-test-runtime.cjs");

const rt = runtime({
  modules: {
    react: React,
    "./ResultProductPicks.module.css": {},
    "@supabase/supabase-js": {},
    "react/jsx-runtime": require("react/jsx-runtime"),
    "next/link": ({ href, children }) => React.createElement("a", { href }, children),
    "next/navigation": { notFound() { throw new Error("NOT_FOUND"); } },
  },
});
const { verifiedNailShades } = rt.load("data/verifiedSingleShades.ts");
const { catalogProducts, allOffers } = rt.load("data/products.ts");
const { amazonAsin, isVerifiedAmazonOffer, wishlistOffer } = rt.load("lib/shopEligibility.ts");
const { shadeEvidence } = rt.load("lib/shadeEvidence.ts");

function checkCatalog() {
  const offerOwners = new Map();
  for (const product of verifiedNailShades) {
    assert.equal(product.subcategory, "nail", product.id);
    assert.ok(product.brand.trim(), product.id);
    assert.match(product.name, /^.+ · .+$/, "Missing line or shade on " + product.id);
    assert.match(product.colorHex, /^#[0-9a-f]{6}$/i, product.id);
    assert.equal(shadeEvidence(product), "illustrative", product.id);

    const records = catalogProducts.filter(candidate => candidate.id === product.id);
    assert.equal(records.length, 1, "Missing or duplicate product ID: " + product.id);
    const [offer] = records[0].offers;
    assert.equal(records[0].offers.length, 1, product.id);
    const asin = amazonAsin(offer);
    assert.match(offer.url, /^https:\/\/www\.amazon\.com\/dp\/[A-Z0-9]{10}$/, product.id);
    assert.ok(isVerifiedAmazonOffer(offer), product.id);
    assert.equal(offer.exactShade, true, product.id);
    assert.equal(offer.priceLabel, undefined, product.id);
    assert.equal(offer.priceCents, undefined, product.id);
    assert.equal(wishlistOffer(records[0])?.id, offer.id, product.id);

    const registered = allOffers.filter(candidate => candidate.id === offer.id);
    assert.equal(registered.length, 1, "Missing or duplicate outbound offer ID: " + offer.id);
    assert.equal(registered[0].productId, product.id, offer.id);
    assert.equal(allOffers.filter(candidate => amazonAsin(candidate) === asin).length, 1,
      "ASIN shared with another catalog offer: " + asin);
    assert.ok(!offerOwners.has(offer.id), "Duplicate nail offer: " + offer.id);
    offerOwners.set(offer.id, product.id);
  }
  assert.deepEqual(new Set(catalogProducts.filter(p => p.subcategory === "nail").map(p => p.id)),
    new Set(verifiedNailShades.map(p => p.id)), "Unverified nail products in catalog");
  return offerOwners;
}

function linksTo(html, prefix) {
  return Array.from(html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g), match => match[1])
    .filter(href => href.startsWith(prefix)).map(href => href.split("?")[0]);
}

async function checkSeasonPages(offerOwners) {
  const { toneProfiles } = rt.load("lib/palettes.ts");
  const { toneSlug } = rt.load("lib/seasonPages.ts");
  const season = rt.load("app/season/[slug]/page.tsx");
  const nails = rt.load("app/season/[slug]/nails/page.tsx");
  const { swatchDistance, MAX_SWATCH_DISTANCE } = rt.load("lib/colorDiscovery.ts");
  const generatedSlugs = new Set(nails.generateStaticParams().map(({ slug }) => slug));
  assert.deepEqual(generatedSlugs, new Set(toneProfiles.map(tone => toneSlug(tone.id))));
  const reachable = new Set();
  let minimum = Infinity;
  for (const tone of toneProfiles) {
    const slug = toneSlug(tone.id);
    const params = Promise.resolve({ slug });
    const seasonHtml = renderToStaticMarkup(await season.default({ params }));
    const categoryPath = "/season/" + slug + "/nails";
    assert.ok(linksTo(seasonHtml, "/season/").includes(categoryPath),
      "Season page does not link to " + categoryPath);

    const nailHtml = renderToStaticMarkup(await nails.default({ params }));
    const offerLinks = linksTo(nailHtml, "/go/");
    const picks = new Set();
    for (const path of offerLinks) {
      const productId = offerOwners.get(path.slice("/go/".length));
      assert.ok(productId, "Unregistered or non-nail offer on " + categoryPath + ": " + path);
      picks.add(productId);
      reachable.add(productId);
    }
    assert.equal(picks.size, offerLinks.length, "Duplicate nail cards on " + categoryPath);
    const expected = verifiedNailShades.filter(product =>
      tone.colors.some(hex => swatchDistance(product.colorHex, hex) <= MAX_SWATCH_DISTANCE));
    assert.deepEqual(picks, new Set(expected.map(product => product.id)),
      "Page does not show the nail shades matching the existing lip color cutoff: " + categoryPath);
    assert.ok(picks.size >= 4, "Fewer than four distinct nail picks on " + categoryPath);
    minimum = Math.min(minimum, picks.size);
  }

  assert.deepEqual(reachable, new Set(offerOwners.values()),
    "Each nail shade must have a buy link on at least one season's nails page");
  console.log(`NAIL_SHADES_PASS shades=${reachable.size} tones=${toneProfiles.length} minimum_per_tone=${minimum}`);
}

checkSeasonPages(checkCatalog()).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
