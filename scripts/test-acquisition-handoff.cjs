/** Buyer configuration, not production credentials. */
const assert = require("node:assert/strict");
const { runtime, source } = require("./free-service-test-runtime.cjs");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const fixture = { id: "fixture", retailer: "amazon", url: "https://www.amazon.com/dp/B000000000?tag=old-fixture-20" };
const unconfigured = runtime();
const configured = runtime({ env: { AMAZON_ASSOCIATE_TAG: "buyer-fixture-20", NEXT_PUBLIC_SITE_URL: "https://shop.example" } });
assert.equal(new URL(unconfigured.load("lib/retailers.ts").resolveOfferUrl(fixture)).searchParams.has("tag"), false);
assert.equal(new URL(configured.load("lib/retailers.ts").resolveOfferUrl(fixture)).searchParams.get("tag"), "buyer-fixture-20");
assert.equal(configured.load("lib/siteConfig.ts").SITE_URL, "https://shop.example");
assert.equal(configured.load("app/robots.ts").default().sitemap, "https://shop.example/sitemap.xml");
assert.equal(configured.load("lib/colorGuides.ts").GUIDE_ORIGIN, "https://shop.example");
assert.match(source("app/pricing/page.tsx"), /permanentRedirect\("\/"\)/);
assert(!source("app/sitemap.ts").includes('"/pricing"'));
execFileSync(process.execPath, [path.join(__dirname, "export-public-catalog.cjs"), "--check"], { stdio: "inherit" });
console.log("ACQUISITION_HANDOFF_PASS");
