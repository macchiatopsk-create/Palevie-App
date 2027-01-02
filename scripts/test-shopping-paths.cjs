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
for (const [category, routePath, label] of [["fashion", "/shop?tab=clothes&palette=${mood}", "Shop Fashion"], ["beauty", "/shop?tab=beauty&palette=${mood}", "Shop Beauty"]]) {
  assert.ok(paths.includes(`href={`+"`"+routePath+"`"+`} className="rs-shop-path`) || paths.includes(`href="${routePath}" className="rs-shop-path`), `Result needs a ${category} card`);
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
assert.ok(shop.includes("data-mood-fashion") && shop.includes("paletteFashionSections(fashion.colors"), "Fashion falls back to the quiz-chosen palette without a season profile");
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
    if (name === "@/lib/shadeSearch") return require("./free-service-test-runtime.cjs").runtime().load("lib/shadeSearch.ts");
    if (name === "crypto") return require("node:crypto");
    throw Error("Unexpected import " + name);
  },
}, { filename: "app/api/events/route.ts" });
const post = (name, props) => moduleStub.exports.POST(new Request("https://test.invalid/api/events", {
  method: "POST", headers: { "content-type": "application/json", "x-palevie-visitor": "shop-route-test", "user-agent": "Mozilla/5.0" },
  body: JSON.stringify({ name, props }),
}));
// ---- Behavioral checks for the second review round ----
const {harness} = require("./component-test-harness.cjs");
function loadLib(files, mocks = {}) {
  const store = new Map(), cache = new Map();
  const win = { localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) }, dispatchEvent() {} };
  const ctx = vm.createContext({ window: win, Event: class {}, console, JSON, Set, Map, Array, Object, Date, Number, String, Math });
  function load(rel) {
    const abs = path.resolve(root, rel);
    if (cache.has(abs)) return cache.get(abs).exports;
    const mod = { exports: {} }; cache.set(abs, mod);
    const code = ts.transpileModule(fs.readFileSync(abs, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText;
    const req = spec => { if (mocks[spec]) return mocks[spec]; const b = spec.startsWith("@/") ? path.join(root, spec.slice(2)) : path.resolve(path.dirname(abs), spec); for (const x of ["", ".ts"]) if (fs.existsSync(b + x) && fs.statSync(b + x).isFile()) return load(b + x); throw Error("Unmocked " + spec); };
    vm.runInContext("(function(require,module,exports){" + code + "\n})", ctx)(req, mod, mod.exports);
    return mod.exports;
  }
  return files.map(load);
}
{
  // 1 + 5: result cards hand over the palette they showed and also log the existing Shop entry metric.
  for (const mood of ["soft", "bright"]) {
    const h = harness("components/ResultShopPaths.tsx", { mood });
    const fashionLink = h.find("a", "Shop Fashion"), beautyLink = h.find("a", "Shop Beauty");
    assert.equal(fashionLink.props.href, `/shop?tab=clothes&palette=${mood}`, "fashion card must pass the displayed palette");
    assert.equal(beautyLink.props.href, `/shop?tab=beauty&palette=${mood}`, "P2-3 beauty card must pass the displayed palette too");
    fashionLink.props.onClick(); beautyLink.props.onClick();
    const clicks = h.events.filter(e => e.name === "discovery_shop_clicked");
    assert.equal(clicks.length, 2, "both cards must log discovery_shop_clicked");
    assert.deepEqual(clicks.map(c => c.properties.category), ["fashion", "beauty"]);
    for (const c of clicks) { assert.equal(c.properties.surface, "quick_result"); assert.equal(c.properties.mood, mood); }
    assert.equal(h.events.filter(e => e.name === "shop_category_selected").length, 2, "existing category event stays");
  }
  console.log("PASS result cards pass palette and log discovery_shop_clicked");

  const [disc, style, wishlist] = loadLib(["lib/discoveryPreferences.ts", "lib/style.ts", "lib/wishlist.ts"]);
  // 1: card palette wins over a missing mood and is not an implicit preference.
  const none = disc.normalizeDiscovery(null);
  assert.equal(disc.fashionPalette(none, null), null, "no preference, no card palette: picker");
  const fromCard = disc.fashionPalette(none, "soft");
  assert.equal(fromCard.label, "Soft & everyday"); assert.equal(fromCard.source, "palette");
  const season = disc.normalizeDiscovery({ mood: "warm", feedback: null, source: "mood" });
  assert.equal(disc.fashionPalette(season, "bright").label, "Bright & playful", "card palette beats stored mood");
  assert.equal(disc.normalizeDiscovery(null).mood, null, "helper never writes preferences");
  console.log("PASS shop shows the palette the card showed");

  // 4: drape colors are labelled as drape picks, never with a rejected mood.
  const drape = disc.normalizeDiscovery({ mood: "deep", feedback: "no", likedColors: ["#FFFFFF"], source: "drape" });
  const dp = disc.fashionPalette(drape, null);
  assert.equal(dp.source, "drape"); assert.equal(dp.label, "Your draping picks"); assert.equal(dp.toneId, "drape");
  assert.deepEqual(Array.from(dp.colors), ["#FFFFFF"]);
  for (const piece of style.moodStarterPieces(dp.colors)) assert.ok(!/deep|dramatic/i.test(piece.query + piece.label), "drape pieces must not carry the rejected mood");
  assert.ok(/white/.test(style.moodStarterPieces(dp.colors)[0].query), "query names the actual color");
  console.log("PASS drape colors are not labelled with the old mood");

  // 2: two colors of the same garment are different wishlist items.
  const coral = style.moodStarterPieces(["#F28C6F"])[0], rose = style.moodStarterPieces(["#C9A0AC"])[0];
  assert.notEqual(coral.query, rose.query); assert.notEqual(coral.label, rose.label);
  const ids = [coral, rose].map(p => wishlist.pieceId("casual", p.query, p.colorKey));
  assert.notEqual(ids[0], ids[1]);
  assert.ok(wishlist.toggleSaved(coral, "casual", "mood:warm").saved);
  const second = wishlist.toggleSaved(rose, "casual", "mood:soft");
  assert.ok(second.saved, "rose must save, not look already saved"); assert.equal(second.items.length, 2);
  assert.equal(wishlist.toggleSaved(rose, "casual", "mood:soft").items.length, 1, "removing rose keeps coral");
  assert.equal(wishlist.loadWishlist()[0].label, coral.label);
  // Season pieces keep their existing ids (no duplicate migration).
  assert.equal(wishlist.pieceId("casual", "coral blouse women"), "casual:coral blouse women");
  console.log("PASS colors are separate wishlist items");

  const failures = [];
  const check = (name, fn) => { try { fn(); } catch (e) { failures.push(name); console.log("FAIL " + name + ": " + String(e.message).split("\n")[0]); } };
  // 3 (P3): remote wishlist mirrors local fashion toggles, checked by behavior with a mocked remote.
  check("P3-remote-wishlist", () => {
    const calls = [];
    const cloud = { pushWishlistItem: async item => { calls.push(["push", item.id]); }, removeWishlistItem: async id => { calls.push(["remove", id]); } };
    const [, style2, wl2, fw] = loadLib(["lib/discoveryPreferences.ts", "lib/style.ts", "lib/wishlist.ts", "lib/fashionWishlist.ts"], { "./cloudWishlist": cloud });
    const piece = style2.moodStarterPieces(["#F28C6F"])[0], id = wl2.pieceId("casual", piece.query, piece.colorKey);
    assert.ok(fw.toggleFashionItem(piece, "casual", "mood:warm").saved);
    assert.ok(!fw.toggleFashionItem(piece, "casual", "mood:warm").saved);
    assert.deepEqual(calls, [["push", id], ["remove", id]], "fashion heart must push then remove the same item id remotely");
    assert.ok(/toggleFashionItem\(/.test(shop) && !/toggleSaved\(/.test(shop), "all fashion tiles must go through toggleFashionItem");
    assert.ok(shop.includes('isColorMood(pal))setPaletteMood(pal)') && shop.includes("fashionPalette(preferences,paletteMood)"), "Shop reads the palette param without saving it");
    assert.ok(!/saveDiscoveryPreferences/.test(shop), "palette param must not be stored as a preference");
    console.log("PASS remote wishlist mirrors fashion toggles");
  });

  // P2-1: a rejected mood is not recommended through an old palette link.
  check("P2-1", () => {
    const rejected = disc.normalizeDiscovery({ mood: "deep", feedback: "no", source: "mood" });
    assert.equal(disc.fashionPalette(rejected, "deep"), null, "rejected mood via old link must not recommend");
    assert.equal(disc.fashionPalette(rejected, "soft").source, "palette", "other palette links still work");
    assert.ok(disc.fashionPalette(disc.normalizeDiscovery({ mood: "deep", feedback: "yes", source: "mood" }), "deep"), "accepted mood via link works");
    assert.deepEqual(Array.from(disc.shopReferenceColors(rejected, "deep")), [], "rejected mood is not a comparison palette either");
    console.log("PASS P2-1 rejected palette link");
  });

  // P2-2: card palette changes colors only; saved style and clothing-type filters stay.
  check("P2-2", () => {
    const colors = ["#B08699", "#C9A099"];
    const sec = style.paletteFashionSections(colors, ["office", "romantic"], ["dresses"], undefined, null);
    assert.deepEqual(sec.map(x => x.style), ["office", "romantic"]);
    for (const x of sec) { assert.ok(x.pieces.length > 0); for (const pc of x.pieces) { assert.equal(pc.cat, "dresses", "clothing type filter kept"); assert.ok(colors.includes(pc.hex), "palette colors used"); } }
    const none = style.paletteFashionSections(colors, [], []);
    assert.equal(none.length, 1); assert.equal(none[0].style, "casual"); assert.ok(none[0].pieces.some(x => x.cat === "bottoms" || x.cat === "shoes"), "casual starters only without saved prefs");
    const catsOnly = style.paletteFashionSections(colors, [], ["tops"]);
    assert.ok(catsOnly[0].pieces.every(x => x.cat === "tops"), "clothing types alone are respected");
    console.log("PASS P2-2 saved fashion prefs kept under card palette");
  });

  // P2-3: Beauty card palette becomes this visit's comparison colors (not persisted).
  check("P2-3", () => {
    const colors = disc.shopReferenceColors(disc.normalizeDiscovery(null), "soft");
    assert.ok(colors.length > 0, "palette from the card compares products even without a saved mood");
    assert.ok(shop.includes("shopReferenceColors(preferences,paletteMood)"), "Shop must use the shared comparison colors");
    console.log("PASS P2-3 beauty palette drives comparison");
  });

  // P2-4: names already defined in the draping pairs win over hue approximation.
  check("P2-4", () => {
    assert.ok(/soft ivory/.test(style.moodStarterPieces(["#F8EBD8"])[0].query), "Soft ivory keeps its name");
    assert.ok(/camel/.test(style.moodStarterPieces(["#BC8A5E"])[0].query), "Camel keeps its name");
    assert.ok(!/orange/.test(style.moodStarterPieces(["#BC8A5E", "#F8EBD8"]).map(x => x.query).join(" ")));
    assert.ok(/coral|orange|pink|red/.test(style.moodStarterPieces(["#F28C6F"])[0].query), "unnamed colors are still approximated");
    console.log("PASS P2-4 drape color names");
  });

  // P3: same garment + same color is one saved item across paths; different colors stay separate.
  check("P3-dedupe-copy", () => {
    // Real season-path piece (Winter white) vs real draping-path piece (#FFFFFF "Pure white"): different color words, same garment + hex.
    const seasonAll = style.stylePieces("winter-cool", "casual"), si = seasonAll.findIndex(p => p.hex.toLowerCase() === "#ffffff");
    assert.ok(si >= 0, "winter palette includes white");
    const seasonPiece = seasonAll[si], drapePiece = style.moodStarterPieces(["#FFFFFF"])[si];
    assert.equal(drapePiece.cat, seasonPiece.cat, "same garment slot");
    assert.notEqual(seasonPiece.query, drapePiece.query, "queries differ by color word (" + seasonPiece.query + " vs " + drapePiece.query + ")");
    assert.ok(wishlist.toggleSaved(drapePiece, "casual", "drape").saved);
    assert.ok(wishlist.isPieceSaved(wishlist.loadWishlist(), seasonPiece, "casual"), "season-path heart shows saved");
    const again = wishlist.toggleSaved(seasonPiece, "casual", "winter");
    assert.ok(!again.saved && again.items.filter(i => i.kind === "style" && String(i.hex).toLowerCase() === "#ffffff" && i.cat === drapePiece.cat).length === 0, "same item is removed, not saved twice");
    assert.ok(wishlist.toggleSaved(drapePiece, "casual", "drape").saved);
    assert.ok(!wishlist.isPieceSaved(wishlist.loadWishlist(), { ...seasonPiece, hex: "#17171A", query: "black " + seasonPiece.query }, "casual"), "different colors remain separate");
    assert.ok(!wishlist.isPieceSaved(wishlist.loadWishlist(), seasonPiece, "office"), "different style remains separate");
    wishlist.replaceWishlist(wishlist.loadWishlist().filter(i => !(i.kind === "style" && String(i.hex).toLowerCase() === "#ffffff" && i.cat === drapePiece.cat)));
    assert.equal(disc.fashionSourceCopy("palette"), "this palette's colors");
    assert.ok(!/chose in the quiz/.test(disc.fashionSourceCopy("palette")) && /chose in the quiz/.test(disc.fashionSourceCopy("mood")));
    assert.ok(shop.includes("fashionSourceCopy(fashion.source)"), "Shop intro uses the neutral copy helper");
    console.log("PASS P3 dedupe and neutral palette copy");
  });
  // P4: a rejected ?palette= link must not hijack the clothes tab when a season profile exists.
  check("P4-rejected-link-fallback", () => {
    assert.ok(shop.includes('tab==="clothes"?(usablePaletteMood(preferences,paletteMood)||!profile||!rawProfile?'), "clothes branch uses the usable palette only");
    assert.ok(!shop.includes('tab==="clothes"?(paletteMood||'), "raw paletteMood no longer forces the palette branch");
    const rejected = disc.normalizeDiscovery({ mood: "deep", feedback: "no", source: "mood" });
    assert.equal(disc.usablePaletteMood(rejected, "deep"), false);
    assert.equal(disc.usablePaletteMood(rejected, "soft"), true);
    console.log("PASS P4 rejected palette link falls back");
  });
  if (failures.length) throw new Error("Failed: " + failures.join(", "));
}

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
