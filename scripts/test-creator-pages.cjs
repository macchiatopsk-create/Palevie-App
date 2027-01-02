/* Creator pages: validation, redirect exactness, disclosure, demo safety, /quiz unchanged.
 * Runs the real TypeScript. No network, database writes or customer data.
 */
const assert = require("node:assert/strict");
const { runtime, source } = require("./free-service-test-runtime.cjs");

const rows = [];
const db = { from: table => ({ insert: row => ({ abortSignal: async () => { rows.push({ table, row }); return { error: null }; } }) }) };
const rt = runtime({ db, env: { AMAZON_ASSOCIATE_TAG: "test-owner-20" } });
const lib = rt.load("lib/creators.ts");
const { CREATORS } = rt.load("data/creators.ts");
const demo = CREATORS.find(c => c.slug === "demo");
const clone = value => JSON.parse(JSON.stringify(value));
let checks = 0;
async function check(name, fn) { await fn(); checks++; console.log("PASS creator pages: " + name); }

const valid = (changes = {}) => ({ ...clone(demo), slug: "sample", demo: false, ...changes });
function errorsFor(mutate) { const c = valid(); mutate(c); return lib.validateCreators([c]).join("\n"); }
const AGENT = "Mozilla/5.0 (Linux; Android 15) Chrome/135 Mobile Safari/537.36";

(async () => {
  await check("shipped entries are valid", () => {
    assert.equal(lib.validateCreators(CREATORS).join("\n"), "");
    lib.assertValidCreators(CREATORS);
  });
  await check("validation errors are clear", () => {
    assert.equal(lib.validateCreators([valid()]).length, 0);
    const cases = [
      [c => { c.slug = "Bad Slug"; }, /slug may only use/],
      [c => { c.slug = "admin"; }, /reserved word/],
      [c => { c.slug = "demo"; }, /reserved for the example/],
      [c => { c.intro = "x".repeat(121); }, /intro is 121 characters; the maximum is 120/],
      [c => { c.picks[0].note = "x".repeat(201); }, /note is 201 characters/],
      [c => { c.picks[1].id = c.picks[0].id; }, /id is used twice/],
      [c => { c.picks = c.picks.slice(0, 3); }, /needs 4 to 10 picks; it has 3/],
      [c => { c.picks[0].url = "http://example.com/a"; }, /url must start with https/],
      [c => { c.picks[0].url = "javascript:alert(1)"; }, /url must start with https/],
      [c => { c.picks[0].url = "https://example.com/a b"; }, /spaces or non-ASCII/],
      [c => { c.picks[0].url = "https://example.com/a\r\nX: y"; }, /spaces or non-ASCII/],
      [c => { c.picks[0].url = "https://u:p@example.com/a"; }, /username or password/],
      [c => { c.picks[0].url = "https://palevie.com/go/x"; }, /outside website/],
      [c => { c.picks[0].url = "https://www.amazon.com/dp/B000000000?tag=test-owner-20"; }, /Palevie's Amazon tag/],
      [c => { c.picks[0].url = "https://www.amazon.com/dp/B000000000?tag=Test-Owner-20"; }, /Palevie's Amazon tag/],
      [c => { c.profileUrl = "http://example.com"; }, /profileUrl must start with https/],
      [c => { c.picks.forEach(p => { p.moods = ["soft"]; }); }, /no pick for mood bright, deep, warm, cool/],
      [c => { c.picks[0].moods = ["spring"]; }, /moods must list/],
      [c => { c.fallbackPickIds = ["nope"]; }, /not one of the picks/],
    ];
    for (const [mutate, expected] of cases) assert.match(errorsFor(mutate), expected);
    assert.match(lib.validateCreators([valid(), valid()]).join("\n"), /more than one creator/);
    assert.match(lib.validateCreators([{ ...clone(demo), picks: demo.picks.map((p, i) => i ? p : { ...p, url: p.url + "?ref=x" }) }]).join("\n"), /plain product pages/);
    assert.throws(() => lib.assertValidCreators([valid({ name: "" })]), /data\/creators\.ts is not valid:[\s\S]*name is required/);
  });
  await check("fallback picks cover a mood with none", () => {
    const c = valid({ fallbackPickIds: [demo.picks[0].id] });
    c.picks.forEach(p => { p.moods = ["soft"]; });
    assert.equal(lib.validateCreators([c]).length, 0);
    const shown = lib.picksForMood(c.picks, "deep", c.fallbackPickIds);
    assert.equal(shown.fallback, true);
    assert.deepEqual(Array.from(shown.picks, p => p.id), [c.picks[0].id]);
    for (const mood of lib.MOOD_IDS) assert(lib.picksForMood(demo.picks, mood).picks.length > 0, mood);
  });
  await check("unknown or inactive slug is a 404", () => {
    assert.equal(lib.findActiveCreator(CREATORS, "nobody"), undefined);
    assert.equal(lib.findActiveCreator([valid({ active: false })], "sample"), undefined);
    const page = source("app/with/[slug]/page.tsx");
    assert(page.includes("export const dynamicParams = false"));
    assert(page.includes("CREATORS.filter(c => c.active)"));
    assert(page.includes("if (!creator) notFound()"));
    assert(page.includes("assertValidCreators(CREATORS"));
  });

  // Add a live non-demo creator with awkward but legitimate affiliate URLs.
  const urls = [
    "https://www.amazon.com/dp/B000000000?tag=samplecreator-20&linkCode=ll1&ref_=as_li_ss_tl",
    "https://Example.COM",
    "https://go.example.net/r?u=https%3A%2F%2Fshop.example%2Fp%3Fa%3D1&x=%7e+y#frag",
    "https://example.com/a/../b?b=2&a=1&a=1&empty=",
  ];
  CREATORS.push(valid({ picks: clone(demo.picks).map((p, i) => ({ ...p, url: urls[i] ?? p.url })) }));
  const route = rt.load("app/go/with/[slug]/[pickId]/route.ts");
  const call = (slug, pickId, query = "", method = "GET") => route.GET(
    new Request(`https://palevie.example/go/with/${slug}/${pickId}${query}`, { method, headers: { "user-agent": AGENT } }),
    { params: Promise.resolve({ slug, pickId }) });
  const flush = async () => { for (const task of rt.afterTasks.splice(0)) await task(); };

  await check("302 to the creator's URL byte for byte, ignoring the request's query", async () => {
    assert.equal(lib.validateCreators(CREATORS).join("\n"), "");
    for (const [i, url] of urls.entries()) {
      const res = await call("sample", demo.picks[i].id, "?utm_source=ig&tag=test-owner-20&url=https%3A%2F%2Fevil.test");
      assert.equal(res.status, 302);
      assert.equal(res.headers.get("location"), url);
      assert(!res.headers.get("location").includes("palevie"));
    }
  });
  await check("no open redirect", async () => {
    for (const [slug, id] of [["nobody", demo.picks[0].id], ["sample", "nope"], ["https:", "evil.test"]]) {
      const res = await call(slug, id, "?url=https://evil.test&to=https://evil.test");
      assert.equal(res.status, 404);
      assert.equal(res.headers.get("location"), null);
    }
    CREATORS.at(-1).active = false;
    assert.equal((await call("sample", demo.picks[0].id)).status, 404);
    CREATORS.at(-1).active = true;
    const code = source("app/go/with/[slug]/[pickId]/route.ts");
    assert(!code.includes("resolveOfferUrl") && !code.includes('get("url")'));
  });
  await check("click is logged against the creator", async () => {
    await flush(); rows.length = 0;
    await call("sample", demo.picks[0].id, "?v=visitor-1&utm_source=ig&utm_content=reel&creator=someone-else");
    await flush();
    assert.equal(rows.length, 1);
    assert.equal(rows[0].table, "outbound_clicks");
    const row = rows[0].row;
    assert.equal(row.offer_id, `creator:sample:${demo.picks[0].id}`);
    assert.equal(row.product_id, demo.picks[0].id);
    assert.equal(row.retailer, demo.picks[0].networkLabel);
    assert.equal(row.visitor_id, "visitor-1");
    assert.deepEqual(clone(row.attribution), { utm_source: "ig", utm_content: "reel", creator: "sample" });
    await call("sample", demo.picks[0].id, "", "HEAD"); await flush();
    assert.equal(rows.length, 1);
  });
  await check("visit attribution keeps utm source and content", () => {
    const vm = require("node:vm");
    const script = rt.load("lib/browserTelemetry.ts").BROWSER_TELEMETRY_SCRIPT;
    const store = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
    let onPage = true;
    const d = { readyState: "complete", visibilityState: "visible", referrer: "", addEventListener() {},
      querySelector: () => onPage ? { getAttribute: () => "sample" } : null };
    const w = { location: { pathname: "/with/sample", search: "?utm_source=ig&utm_content=bio" }, localStorage: store(), sessionStorage: store(), addEventListener() {} };
    vm.runInNewContext(script, { window: w, document: d, navigator: { userAgent: "fixture" }, crypto: require("node:crypto").webcrypto,
      Date, Math, JSON, Map, Set, URL, URLSearchParams, Error, Promise, setTimeout, clearTimeout, fetch: () => new Promise(() => {}) });
    let latest = w.__palevieTelemetry.capture().latest;
    assert.deepEqual([latest.creator, latest.source, latest.content], ["sample", "ig", "bio"]);
    onPage = false; w.location.pathname = "/shop"; w.location.search = "";
    latest = w.__palevieTelemetry.capture().latest;
    assert.deepEqual([latest.creator, latest.source, latest.content], ["sample", "ig", "bio"]);
  });
  await check("server visits include /with/<slug> with its creator", () => {
    const visits = rt.load("lib/server/serverVisitAnalytics.ts");
    const headers = new Headers({ "user-agent": AGENT, "sec-fetch-mode": "navigate", "sec-fetch-dest": "document" });
    assert(visits.isDocumentVisit("GET", "/with/sample", headers));
    assert(!visits.isDocumentVisit("GET", "/with/sample/opengraph-image", headers));
    assert.equal(visits.creatorFromPath("/with/sample"), "sample");
    assert.equal(visits.creatorFromPath("/quiz"), null);
    assert(source("proxy.ts").includes('"/with/:slug"'));
  });
  await check("disclosure is shown where the picks start", () => {
    assert.equal(lib.creatorDisclosure({ name: "Sample", demo: false }), "Sample earns a commission from these links. Palevie does not.");
    assert.match(lib.creatorDisclosure(demo), /no affiliate tag/);
    const untagged = runtime().load("lib/creators.ts");
    assert.equal(untagged.creatorDisclosure({ name: "Sample", demo: false }), "Product links from Sample.");
    assert.equal(untagged.validateCreators(CREATORS).join(""), "");
    const picks = source("components/CreatorPicks.tsx");
    assert(picks.indexOf("{disclosure}") > 0 && picks.indexOf("{disclosure}") < picks.indexOf("<ul>"));
    assert(!picks.includes("<details"));
    assert(picks.includes('rel="sponsored nofollow noopener"'));
    assert(picks.includes("/go/with/${slug}/${pick.id}"));
  });
  await check("demo is labelled, noindex, untagged and not in the sitemap", () => {
    assert(demo.demo && demo.active);
    for (const pick of demo.picks) assert(!new URL(pick.url).search, pick.url);
    assert(source("app/with/[slug]/page.tsx").includes("creator.demo ? { robots: { index: false, follow: true } }"));
    assert(source("components/CreatorPage.tsx").includes("This creator is made up"));
    const sitemap = rt.load("app/sitemap.ts").default();
    assert(!sitemap.some(entry => entry.url.includes("/with")));
  });
  await check("/quiz is unchanged without the slot, and creator pages do not reuse its picks block", () => {
    const quick = source("components/QuickQuizClient.tsx");
    assert(quick.includes('if(!resultSlot)router.replace("/quiz?retake=1&start=questions"'));
    assert(quick.includes("feedback!==\"no\"&&!resultSlot&&<ResultShopPaths mood={active}/>"));
    assert(quick.includes("(resultSlot?resultSlot(active):<ResultProductPicks mood={active}/>)"));
    // A creator page keeps its visitors: no Palevie share block there.
    assert(quick.includes("{!resultSlot&&<FriendLoop mood={active}/>}"));
    assert(!source("components/QuizHub.tsx").includes("resultSlot"));
    assert(!source("app/quiz/page.tsx").includes("resultSlot"));
    for (const file of ["components/CreatorPage.tsx", "components/CreatorPicks.tsx", "components/PaleviePicks.tsx"])
      assert(!/ResultProductPicks|ResultShopPaths|palevie-20/.test(source(file)), file);
    assert(!/color[- ]season\b(?![^.]*diagnosis)/i.test(source("components/CreatorPage.tsx")));
  });
  await check("Palevie's own picks: every mood, verified offers, never the creator's product", () => {
    const { paleviePicksFor } = rt.load("lib/creatorShopping.ts");
    const { catalogProducts } = rt.load("data/products.ts");
    const { verifiedAmazonOffer } = rt.load("lib/shopEligibility.ts");
    // The catalog has few verified product families, so a creator can already cover all of them.
    const everything = catalogProducts.map(p => ({ brand: p.brand, title: p.name.split(" · ")[0] }));
    for (const mood of lib.MOOD_IDS) {
      assert(paleviePicksFor(catalogProducts, mood, demo.picks).length > 0, `the example page shows ours for ${mood}`);
      assert.equal(paleviePicksFor(catalogProducts, mood, everything).length, 0);
      const all = paleviePicksFor(catalogProducts, mood, []);
      assert(all.length > 0 && all.length <= 3, mood);
      for (const { product } of all) {
        assert(verifiedAmazonOffer(product), product.id);
        // Recommended by the creator, with or without the brand in the title or a shade after it.
        const family = product.name.split(" · ")[0];
        for (const title of [family, `${product.brand} ${family}`, `${family} in my shade`]) {
          const left = paleviePicksFor(catalogProducts, mood, [{ brand: product.brand.toUpperCase(), title }]);
          assert(!left.some(p => p.product.brand === product.brand && p.product.name.startsWith(family)), `${mood}: ${title}`);
        }
      }
    }
  });
  await check("Palevie's own picks come after the creator's, labelled, and keep the creator in the click", () => {
    const picks = source("components/CreatorPicks.tsx"), ours = source("components/PaleviePicks.tsx");
    assert(picks.indexOf("<PaleviePicks") > picks.indexOf("</ul>"));
    assert(ours.includes("Chosen by Palevie, not by {name}. As an Amazon Associate, Palevie earns from qualifying purchases."));
    assert(ours.indexOf("As an Amazon Associate") < ours.indexOf("<ul>"));
    assert(ours.includes('rel="sponsored nofollow noopener noreferrer"'));
    assert(!ours.includes("return null") && ours.includes('href="/shades"'), "the link to our shade pages stays when no product is left");
    assert(ours.includes('params.set("creator", slug)'));
    assert(source("app/go/[offerId]/route.ts").includes('"creator"'));
  });
  console.log("CREATOR_PAGES_PASS checks=" + checks);
})().catch(error => { console.error(error); process.exitCode = 1; });
