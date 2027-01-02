const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { browser, runtime } = require("./free-service-test-runtime.cjs");
const { harness } = require("./component-test-harness.cjs");

const rt = runtime({
  modules: {
    react: React,
    "./ResultProductPicks.module.css": {},
    "./ShopClient.module.css": {},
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

// Shades identified in the cross-review independently of the matcher implementation.
const excludedByTone = {
  "spring-light": ["essie-find-me-an-oasis", "essie-bikini-so-teeny", "essie-check-your-baggage", "opi-apricot-af"],
  "spring-warm": ["essie-chinchilly", "sally-hansen-fast-mauver", "essie-eternal-optimist", "opi-alpaca-my-bags"],
  "spring-bright": ["opi-alpaca-my-bags", "essie-eternal-optimist", "sally-hansen-mauve-it"],
  "spring-vivid": ["opi-alpaca-my-bags", "opi-my-solar-clock-is-ticking", "sally-hansen-mauve-it"],
  "summer-light": ["opi-sunny-bunny", "opi-machu-peach-u", "essie-check-your-baggage"],
  "summer-cool": ["essie-eternal-optimist", "opi-my-solar-clock-is-ticking", "opi-cargo-all-out", "opi-my-italian-is-a-little-rusty"],
  "summer-soft": ["sally-hansen-celes-teal", "sally-hansen-jet-setter", "opi-my-solar-clock-is-ticking"],
  "summer-muted": ["sally-hansen-celes-teal", "sally-hansen-jet-setter", "opi-my-solar-clock-is-ticking"],
  "autumn-warm": ["sally-hansen-jet-setter", "sally-hansen-catch-my-shift", "sally-hansen-fast-mauver", "sally-hansen-celes-teal"],
  "autumn-soft": ["opi-apricot-af", "opi-cajun-shrimp", "sally-hansen-celes-teal"],
  "autumn-muted": ["sally-hansen-jet-setter", "sally-hansen-celes-teal"],
  "autumn-deep": ["opi-yoga-ta-get-this-blue"],
  "winter-cool": ["opi-my-solar-clock-is-ticking", "opi-my-italian-is-a-little-rusty", "opi-cargo-all-out", "sally-hansen-mauve-it", "opi-cajun-shrimp", "sally-hansen-peachy-breeze"],
  "winter-bright": ["opi-cajun-shrimp", "opi-alpaca-my-bags", "sally-hansen-peachy-breeze"],
  "winter-vivid": ["opi-cajun-shrimp", "opi-suzi-the-first-lady-of-nails", "opi-cargo-all-out", "opi-you-dont-know-jacques", "sally-hansen-peachy-breeze"],
  "winter-deep": ["sally-hansen-across-the-multiverse", "opi-espresso-your-inner-self", "opi-suzi-the-first-lady-of-nails", "opi-you-dont-know-jacques"],
};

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
  const { availableBrands } = rt.load("lib/beautyPrefs.ts");
  const faceBrands = catalogProducts.filter(p => p.category === "makeup" && p.subcategory !== "nail" && p.brand !== "Palevie Edit");
  assert.deepEqual(new Set(availableBrands()), new Set(faceBrands.map(p => p.brand)), "Makeup quiz brand choices");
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
  const { swatchDistance } = rt.load("lib/colorDiscovery.ts");
  const generatedSlugs = new Set(nails.generateStaticParams().map(({ slug }) => slug));
  assert.deepEqual(generatedSlugs, new Set(toneProfiles.map(tone => toneSlug(tone.id))));
  const byId = new Map(verifiedNailShades.map(p => [p.id, p]));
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
      const { colorHex } = byId.get(productId);
      const nearestPalette = Math.min(...tone.colors.map(hex => swatchDistance(colorHex, hex)));
      const nearestAvoid = Math.min(...tone.avoid.map(hex => swatchDistance(colorHex, hex)));
      assert.ok(nearestPalette <= 9, `${tone.id}: ${productId} is outside the seasonal distance limit`);
      assert.ok(nearestPalette <= nearestAvoid, `${tone.id}: ${productId} is closer to an avoid color`);
    }
    assert.equal(picks.size, offerLinks.length, "Duplicate nail cards on " + categoryPath);
    for (const productId of excludedByTone[tone.id]) {
      assert.ok(byId.has(productId), "Unknown review fixture: " + productId);
      assert.ok(!picks.has(productId), `${tone.id} should not recommend ${productId}`);
    }
    assert.ok(picks.size >= 4, "Fewer than four distinct nail picks on " + categoryPath);
    minimum = Math.min(minimum, picks.size);
  }

  console.log(`NAIL_SHADES_PASS shades=${offerOwners.size} tones=${toneProfiles.length} minimum_per_tone=${minimum}`);
}

function checkQuickQuizCards(offerOwners) {
  const Results = rt.load("components/ResultProductPicks.tsx").default;
  const { COLOR_MOODS } = rt.load("lib/colorDiscovery.ts");
  const { nailShadePicks } = rt.load("lib/nailPicks.ts");
  let testedOverflow = false;
  for (const [mood, palette] of Object.entries(COLOR_MOODS)) {
    const available = nailShadePicks(palette.colors).length;
    const html = renderToStaticMarkup(React.createElement(Results, { mood }));
    const nailLinks = linksTo(html, "/go/").filter(path => offerOwners.has(path.slice(4)));
    assert.equal(nailLinks.length, Math.min(4, available), mood + " quiz nail card count");
    if (available > 4) testedOverflow = true;
  }
  assert.ok(testedOverflow, "Exercise the card cap with more than four matching polishes");
}

function checkShopFilter() {
  const win = browser();
  win.location = { pathname: "/shop", search: "?tab=nail" };
  const shop = harness("components/ShopClient.tsx", {}, { window: win });
  while (shop.nodes().some(node => node.type === "button" && node.props.children === "Load more products ↓")) {
    const before = shop.nodes().filter(node => node.type === "article").length;
    shop.find("button", "Load more products").props.onClick();
    shop.flush();
    assert.ok(shop.nodes().filter(node => node.type === "article").length > before, "Load more reveals additional polish cards");
  }
  const nodes = shop.nodes();
  const productLinks = nodes.filter(node => node.props.className === "sh-product-name");
  const offerPaths = productLinks.map(link => link.props.href.split("?")[0]);
  assert.equal(offerPaths.length, verifiedNailShades.length, "One Shop card for each nail shade");
  assert.deepEqual(new Set(offerPaths), new Set(verifiedNailShades.map(p => "/go/" + p.offers[0].id)));
  const Swatch = rt.load("components/ShopShadeSwatch.tsx").default;
  const { isEstimatedShade } = rt.load("lib/shadeEvidence.ts");
  for (const product of catalogProducts.filter(product => product.category === "makeup")) {
    const markup = renderToStaticMarkup(React.createElement(Swatch, { product }));
    assert.equal(markup.includes('aria-label="Estimated shade color">≈'), isEstimatedShade(product), product.id);
  }
  const swatches = nodes.filter(node => node.props.product && node.props.product.subcategory === "nail");
  assert.equal(swatches.length, productLinks.length, "Show a swatch for every illustrative polish");
  const descriptions = new Set(nodes.filter(node => node.type === "a").map(node => node.props["aria-describedby"]));
  for (const { props: { product } } of swatches) assert(descriptions.has("estimated-" + product.id), product.id);
  assert.doesNotMatch(shop.text(), /Try On/i, "The nail tab should hide camera actions and filters");
  shop.unmount();
}

function checkNailCardActions() {
  const win = browser();
  const product = verifiedNailShades[0];
  const [offer] = product.offers;
  const props = { products: [product], paletteLabel: "Cool Winter", toneId: "winter-cool" };
  const mount = () => harness("components/NailShadePicks.tsx", props, { window: win });
  const card = mount();
  const swatch = card.nodes().find(node => node.props.style?.backgroundColor === product.colorHex);
  assert.equal(swatch.props["aria-hidden"], "true");
  const saveLabel = `Save ${product.brand} ${product.name}`;
  const save = card.find("button", "Save for later");
  assert.equal(save.props["aria-label"], saveLabel);
  assert.equal(save.props["aria-pressed"], false);
  save.props.onClick();
  card.flush();
  assert.equal(card.find("button", "Saved to your list").props["aria-pressed"], true);
  assert.ok(card.events.some(event => event.name === "wishlist_added" && event.properties.product === product.id));
  card.unmount();

  const reopened = mount();
  const saved = reopened.find("button", "Saved to your list");
  assert.equal(saved.props["aria-pressed"], true, "Saved state survives a fresh mount from storage");
  assert.equal(saved.props["aria-label"], saveLabel);
  const buy = reopened.find("a", "View shade on Amazon");
  assert.ok(buy.props["aria-label"].includes(buy.props.children));
  const url = new URL(buy.props.href, "https://example.test");
  assert.equal(url.pathname, "/go/" + offer.id);
  assert.equal(url.searchParams.get("utm_source"), "season_nails");
  assert.equal(url.searchParams.get("tone"), props.toneId);
  buy.props.onClick();
  assert.deepEqual(reopened.events.map(event => event.name), [
    "discovery_product_clicked", "retailer_outbound_click", "affiliate_outbound_click",
  ]);
  for (const { properties } of reopened.events) {
    assert.equal(properties.product, product.id);
    assert.equal(properties.offer_id, offer.id);
    assert.equal(properties.retailer, "amazon");
    assert.equal(properties.surface, "season_nails");
  }
  saved.props.onClick();
  reopened.flush();
  assert.equal(reopened.find("button", "Save for later").props["aria-pressed"], false);
  reopened.unmount();
}

async function main() {
  const offerOwners = checkCatalog();
  checkQuickQuizCards(offerOwners);
  checkShopFilter();
  checkNailCardActions();
  await checkSeasonPages(offerOwners);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
