/* Friend mood comparison. Runs the real helper with in-memory storage and a
 * mocked analytics module; no network or customer data.
 */
const assert = require("node:assert/strict");
const { runtime, browser, source } = require("./free-service-test-runtime.cjs");

function setup(search = "") {
  const window = browser(), events = [];
  window.location.search = search;
  const rt = runtime({ window, modules: { "./analytics": { track: (name, props) => events.push({ name, ...props }) } } });
  return { window, events, rt, f: rt.load("lib/friendCompare.ts"), q: rt.load("lib/quickQuizState.ts") };
}
const ID = "0123456789abcdef";
let checks = 0;
async function test(name, fn) { await fn(); checks++; console.log("PASS friend loop: " + name); }
const done = q => { let s = q.initialQuickState(); for (let i = 0; i < 7; i++) s = q.answerQuickState(s, 0); return s; };

(async () => {
  await test("link building and strict id validation", () => {
    const { f } = setup();
    const id = f.newCompareId();
    assert(f.isCompareId(id)); assert.notEqual(id, f.newCompareId());
    for (const bad of [undefined, null, "", "abc", ID + "0", ID.toUpperCase(), "g123456789abcdef", [ID], "<script>aaaaaaaa"]) assert(!f.isCompareId(bad), String(bad));
    const url = new URL(f.friendLink("https://beauty.example", "cool", ID));
    assert.equal(url.pathname, "/m/cool");
    assert.deepEqual([...url.searchParams], [["c", ID], ["utm_source", "friend"], ["utm_medium", "share"], ["utm_campaign", "mood_compare"]]);
    assert.equal(f.friendQuizHref("cool", ID), `/quiz?start=questions&friend=cool&c=${ID}`);
    assert.equal(f.friendQuizHref("cool", null), "/quiz?start=questions&friend=cool");
    assert.equal(f.linkFromSearch("?friend=constructor&c=" + ID), null);
    assert.equal(f.linkFromSearch("?friend=cool&c=nope").id, null);
  });
  await test("all 15 mood pairs have their own sentence and a shade idea", () => {
    const { f, rt } = setup();
    const moods = Object.keys(rt.load("lib/colorDiscovery.ts").COLOR_MOODS), sentences = new Set();
    moods.forEach((a, i) => moods.slice(i).forEach(b => {
      const copy = f.pairCopy(a, b);
      assert(copy && copy.sentence && copy.shade && moods.includes(copy.palette), a + b);
      assert.equal(f.pairCopy(b, a).sentence, copy.sentence);
      assert(!/%|\bmatch score|compatib/i.test(copy.sentence + copy.shade));
      sentences.add(copy.sentence);
    }));
    assert.equal(sentences.size, 15);
    assert.equal(Object.keys(f.PAIR_COPY).length, 15);
  });
  await test("sent counts only for a resolved sheet or a successful copy", async () => {
    const { f, events } = setup(), origin = "https://beauty.example";
    const abort = () => Promise.reject(Object.assign(Error("x"), { name: "AbortError" }));
    let copies = 0; const clipboard = { writeText: async () => { copies++; } };
    assert.equal((await f.sendToFriend("cool", origin, { share: abort, clipboard })).status, "cancelled");
    assert.equal(events.length, 0); assert.equal(copies, 0, "a cancelled sheet must not copy");
    assert.equal((await f.sendToFriend("cool", origin, { clipboard: { writeText: async () => { throw Error("blocked"); } } })).status, "failed");
    assert.equal((await f.sendToFriend("cool", origin, {})).status, "failed");
    assert.equal(events.length, 0);
    let shared;
    assert.equal((await f.sendToFriend("cool", origin, { share: async d => { shared = d; } })).method, "native");
    assert(shared.text && shared.url.includes("/m/cool?c="));
    assert.equal((await f.sendToFriend("warm", origin, { share: () => Promise.reject(Error("unsupported")), clipboard })).method, "copy");
    assert.deepEqual(events.map(e => [e.name, e.mood, e.method]), [["friend_share_sent", "cool", "native"], ["friend_share_sent", "warm", "copy"]]);
    assert(events.every(e => f.isCompareId(e.compare_id)));
  });
  await test("opened and finished count once per browser and id", () => {
    const { f, q, events } = setup(`?start=questions&friend=cool&c=${ID}`);
    f.friendLinkOpened("cool", ID); f.friendLinkOpened("cool", ID); f.friendLinkOpened("cool", null);
    for (let i = 0; i < 2; i++) {
      f.forgetFriend();
      f.friendResume(q.initialQuickState(), q.initialQuickState());
      f.friendQuizStarted(); f.friendQuizCompleted("soft"); f.friendQuizCompleted("soft");
    }
    assert.deepEqual(events.map(e => e.name), ["friend_link_opened", "friend_compare_finished"]);
    assert(events.every(e => e.compare_id === ID));
  });
  await test("the sender's own link is ignored", async () => {
    const { f, q, events, window } = setup();
    let url; await f.sendToFriend("deep", "https://beauty.example", { share: async d => { url = new URL(d.url); } });
    const id = url.searchParams.get("c"); events.length = 0;
    window.location.search = `?start=questions&friend=deep&c=${id}`;
    f.friendLinkOpened("deep", id);
    f.friendResume(q.initialQuickState(), q.initialQuickState());
    f.friendQuizStarted(); f.friendQuizCompleted("deep");
    assert.equal(events.length, 0); assert.equal(f.loadFriend(), null);
  });
  await test("a reload keeps the comparison, and dismissing it stays dismissed", () => {
    const { f, q } = setup(`?start=questions&friend=warm&c=${ID}`);
    const fresh = q.initialQuickState(), completed = done(q);
    assert.equal(f.friendResume(fresh, fresh), fresh);
    assert.equal(f.friendResume(fresh, completed), fresh, "an older result must not stand in for the friend's quiz");
    f.friendQuizStarted(); f.friendQuizCompleted("soft");
    assert.equal(f.friendResume(fresh, completed), completed);
    assert.equal(f.loadFriend().phase, "done");
    f.dismissFriend();
    f.friendResume(fresh, completed);
    assert.equal(f.loadFriend().phase, "dismissed");
  });
  await test("a new quiz without a link clears the old friend; a link without an id still works", () => {
    const { f, q, events, window } = setup("?start=questions&friend=bright");
    f.friendResume(q.initialQuickState(), q.initialQuickState());
    f.friendQuizStarted(); f.friendQuizCompleted("soft");
    assert.equal(f.loadFriend().mood, "bright"); assert.equal(events.length, 0, "no id, nothing to count");
    window.location.search = "?retake=1&start=questions";
    f.friendQuizStarted();
    assert.equal(f.loadFriend(), null);
  });
  await test("page is noindex, outside the sitemap, and wired into counting", () => {
    const page = source("app/m/[mood]/page.tsx");
    assert(page.includes("robots: { index: false, follow: false }")); assert(page.includes("notFound()"));
    assert(!/["'`]\/m\//.test(source("app/sitemap.ts")));
    const route = source("app/api/events/route.ts"), types = source("lib/analytics.ts");
    for (const name of ["friend_share_sent", "friend_link_opened", "friend_compare_finished"]) assert(route.includes(`"${name}"`) && types.includes(`"${name}"`), name);
    const visits = setup().rt.load("lib/server/serverVisitAnalytics.ts");
    const headers = new Headers({ "user-agent": "Mozilla/5.0", "sec-fetch-mode": "navigate" });
    assert(visits.isDocumentVisit("GET", "/m/cool", headers));
    for (const path of ["/m", "/m/unknown", "/m/cool/story", "/m/cool/opengraph-image"]) assert(!visits.isDocumentVisit("GET", path, headers), path);
    assert(source("proxy.ts").includes('"/m/:mood"'));
  });
  console.log("FRIEND_LOOP_PASS checks=" + checks);
})().catch(error => { console.error(error); process.exitCode = 1; });
