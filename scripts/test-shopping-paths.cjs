// Run with: node scripts/test-shopping-paths.cjs
// Validates result -> Shop Fashion / Shop Beauty wiring, tab behavior, and the real analytics route with a database stub.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const root = process.env.PV_ROOT || path.resolve(__dirname, "..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const hub = read("components/QuizHub.tsx");
const quick = read("components/QuickQuizClient.tsx");
const paths = fs.existsSync(path.join(root, "components/ResultShopPaths.tsx")) ? read("components/ResultShopPaths.tsx") : "";
const style = read("lib/style.ts");
const shop = read("components/ShopClient.tsx");
const analytics = read("lib/analytics.ts");
const route = read("app/api/events/route.ts");

// The REAL result screen is QuickQuizClient (rendered by QuizHub for /quiz); the cards must live in its completed branch.
assert.ok(hub.includes('import QuickQuizClient from "./QuickQuizClient"') && hub.includes("<QuickQuizClient"), "QuizHub must render QuickQuizClient");
const done = quick.indexOf("if(quiz.completed)return");
const cardsAt = quick.indexOf("<ResultShopPaths");
const picksAt = quick.indexOf("<ResultProductPicks");
assert.ok(done > 0 && cardsAt > done && picksAt > cardsAt, "Quick result must render the shop path cards before product picks");
for (const [category, routePath, label] of [["fashion", "/shop?tab=clothes", "Shop Fashion"], ["beauty", "/shop?tab=beauty", "Shop Beauty"]]) {
  assert.ok(paths.includes(`href="${routePath}" className="rs-shop-path`), `Result needs a ${category} card`);
  assert.ok(paths.includes(`<strong>${label}</strong>`), `${label} label`);
  assert.ok(paths.includes(`category:"${category}",surface:"quiz_result"`), `Track ${category} card selection`);
}

// Shop tabs.
assert.ok(shop.includes('"clothes","beauty"'), "Beauty/clothes deep links must initialize tabs");
assert.ok(shop.includes('tab==="beauty"?p.category==="makeup"'), "Beauty tab must contain makeup only");
assert.ok(shop.includes('(["casual"] as const)'), "Fashion must work without optional style prefs");
assert.ok(!/Tell us your style\./.test(shop), "Style survey must not block fashion");
assert.ok(shop.includes("not verified retailer listings"), "Do not imply verified clothing retailer listings");
assert.ok(!/\/go\/[^"]*clothes|clothing[^\n]{0,40}offers/i.test(shop), "No invented clothing offers");
assert.ok(shop.includes('track("shop_viewed",{category:shopCategory(initialTab),tab:initialTab})'), "shop_viewed carries category/tab");
assert.ok(shop.includes('track("shop_category_selected",{category:shopCategory(key),tab:key,surface:"shop_filter"})'), "tab clicks tracked");
assert.ok(shop.includes('category:"fashion",surface:"shop_clothes"'), "fashion wishlist events labelled");
assert.ok((shop.match(/\/go\/\$\{/g) || []).length >= 1, "/go redirects for verified offers remain");
assert.ok(/Amazon Associate|sponsored/.test(shop + read("components/ResultProductPicks.tsx")), "Affiliate disclosures remain");

// Review fixes.
assert.ok(shop.includes('const TAB_PARAMS=["all",'), "explicit ?tab=all must beat the saved interest");
assert.ok(/const product=catalogProducts\.find\(p=>p\.id===id\);track\(saved\?"wishlist_added":"wishlist_removed",\{label:name,category:product\?/.test(shop), "wishlist events use the product category");
assert.ok(shop.includes('category:drapeProduct.category==="makeup"?"beauty":drapeProduct.category,surface:"shade_drape"});if'), "shade compare retailer click carries category");
assert.ok(shop.includes("data-mood-fashion") && shop.includes("moodStarterPieces(referenceColors"), "Fashion falls back to the quiz-chosen palette without a season profile");
assert.ok(style.includes("export function moodStarterPieces"), "mood starter helper");
assert.ok(!/moodStarterPieces[^\n]{0,200}primaryType/.test(shop), "Mood must not be converted to a season");

// Server must accept the new event but stay allow-list strict.
assert.ok(analytics.includes('"shop_category_selected"'), "Client event must be declared");
const saved = [];
const moduleStub = { exports: {} };
const compiled = ts.transpileModule(route, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS } }).outputText;
vm.runInNewContext(compiled, {
  exports: moduleStub.exports, module: moduleStub, process, console, URL, Date, JSON, Number, String, Map, Set, Array,
  require(name) {
    if (name === "next/server") return { NextResponse: { json: (body, opts = {}) => new Response(JSON.stringify(body), opts) } };
    if (name === "@/lib/server/supabaseAdmin") return { getSupabaseAdmin: () => ({ from(table) { assert.equal(table, "events"); return { async upsert(row) { saved.push(row); return { error: null }; } }; } }) };
    if (name === "@/lib/server/serverVisitAnalytics") return { SERVER_VISIT_COOKIE: "pv_sv", validServerVisitId: () => false };
    if (name === "crypto") return require("node:crypto");
    throw Error("Unexpected import " + name);
  },
}, { filename: "app/api/events/route.ts" });
const post = (name, props) => moduleStub.exports.POST(new Request("https://test.invalid/api/events", {
  method: "POST", headers: { "content-type": "application/json", "x-palevie-visitor": "shop-route-test", "user-agent": "Mozilla/5.0" },
  body: JSON.stringify({ name, props }),
}));
(async () => {
  delete process.env.VERCEL_ENV;
  for (const category of ["fashion", "beauty"]) {
    const resp = await post("shop_category_selected", { category, surface: "quiz_result" });
    assert.equal(resp.status, 200, category + " event must be accepted");
    const last = saved.at(-1);
    assert.equal(last.event_name, "shop_category_selected");
    assert.equal(last.props.category, category);
    console.log("PASS " + category + " path and category event");
  }
  const before = saved.length;
  assert.equal((await post("shop_category_selected_typo", {})).status, 400, "unknown events stay rejected");
  assert.equal(saved.length, before);
  console.log("PASS unknown events still rejected");
  console.log("All shopping path tests passed. No production events were written.");
})().catch(e => { console.error(e); process.exitCode = 1; });
