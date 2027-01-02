// Run with: node scripts/test-camera-events.cjs
// Exercises the actual route with an in-memory database stub. No network calls.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const root = path.join(__dirname, "..");
const routePath = path.join(root, "app/api/events/route.ts");
const routeSource = fs.readFileSync(routePath, "utf8");
const clientSource = fs.readFileSync(path.join(root, "lib/analytics.ts"), "utf8");
const cameraEvents = [
  "drape_mode_selected",
  "drape_camera_requested",
  "drape_camera_permission_granted",
  "drape_camera_started",
  "drape_camera_error",
  "drape_camera_color_switched",
];
const declaredCameraEvents = [...new Set(
  [...clientSource.matchAll(/"(drape_(?:mode_selected|camera_[^"]+))"/g)].map(match => match[1])
)].sort();
assert.deepEqual(declaredCameraEvents, [...cameraEvents].sort(),
  "Update the camera route regression cases when camera events change.");

// Each camera event must actually reach the analytics client when the real components
// run (component harness with mocked getUserMedia/video and a recording track mock).
const { harness, deferred, cameraStream } = require("./component-test-harness.cjs");
const cameraProps = { colors: [{ label: "Rose", hex: "#B08699" }, { label: "Peach", hex: "#DFA58B" }],
  side: 0, onSide() {}, onPick() {}, onCant() {}, onUseMirror() {} };
const names = h => h.events.map(e => e.name);
async function emitterChecks() {
  // Granted flow: requested -> permission_granted -> started (only once playback begins).
  const stream = cameraStream();
  let h = harness("components/CameraDrape.tsx", cameraProps, { getUserMedia: () => Promise.resolve(stream) });
  h.find("button", "Turn on front camera").props.onClick();
  assert.deepEqual(names(h), ["drape_camera_requested"]);
  await h.settle();
  assert.deepEqual(names(h), ["drape_camera_requested", "drape_camera_permission_granted"]);
  assert.ok(!names(h).includes("drape_camera_started"), "started must wait for video playback");
  h.find("video").props.onPlaying(); h.flush();
  assert.deepEqual(names(h), ["drape_camera_requested", "drape_camera_permission_granted", "drape_camera_started"]);
  assert.equal(h.events[2].properties.evidence, "video_playing");
  // Color switch: tapping the other color reports from/to.
  const other = h.nodes().find(n => typeof n.props.onSide === "function" && n.props.colors);
  assert.ok(other, "the live guide must receive the color switch handler");
  other.props.onSide(1);
  const sw = h.events.find(e => e.name === "drape_camera_color_switched");
  assert.ok(sw, "drape_camera_color_switched must be tracked on switch");
  assert.deepEqual({ from: sw.properties.from, to: sw.properties.to }, { from: 0, to: 1 });
  h.unmount();
  // Rejected getUserMedia: drape_camera_error with a reason.
  h = harness("components/CameraDrape.tsx", cameraProps, { getUserMedia: () => Promise.reject(Object.assign(new Error("denied"), { name: "NotAllowedError" })) });
  h.find("button", "Turn on front camera").props.onClick(); await h.settle();
  assert.ok(names(h).includes("drape_camera_requested"));
  const err = h.events.find(e => e.name === "drape_camera_error");
  assert.ok(err && err.properties.reason, "drape_camera_error must be tracked with a reason");
  assert.ok(!names(h).includes("drape_camera_permission_granted") && !names(h).includes("drape_camera_started"));
  h.unmount();
  // Mode selector: choosing camera/mirror tracks drape_mode_selected with the mode.
  for (const mode of ["camera", "mirror"]) {
    const sel = harness("components/ColorDrapingClient.tsx", {});
    sel.flush();
    sel.find("button", mode === "camera" ? "Live camera" : "USE A MIRROR").props.onClick(); sel.flush();
    const ev = sel.events.find(e => e.name === "drape_mode_selected");
    assert.ok(ev, `drape_mode_selected must be tracked for ${mode}`);
    assert.equal(ev.properties.mode, mode);
    sel.unmount();
  }
  // Direct entry (?method=...) also reports the selected mode.
  const direct = harness("components/ColorDrapingClient.tsx", {}, { search: "method=camera" });
  const dev = direct.events.find(e => e.name === "drape_mode_selected");
  assert.ok(dev && dev.properties.mode === "camera" && dev.properties.direct_entry === true, "direct entry must track drape_mode_selected");
  direct.unmount();
}


const inserted = [];
let databaseError = null;
const routeModule = { exports: {} };
const compile = source => ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS },
}).outputText;
const compiled = compile(routeSource);
// The route validates the server-visit cookie with the real helper module.
const visitModule = { exports: {} };
vm.runInNewContext(compile(fs.readFileSync(path.join(root, "lib/server/serverVisitAnalytics.ts"), "utf8")),
  { exports: visitModule.exports, module: visitModule, require });
vm.runInNewContext(compiled, {
  exports: routeModule.exports,
  module: routeModule,
  // Run the route as production regardless of the build environment: Vercel preview
  // builds set VERCEL_ENV=preview, where the route deliberately ignores events.
  process: { ...process, env: { ...process.env, VERCEL_ENV: "production" } },
  URL, Request, Response, console,
  require(name) {
    if (name === "next/server") return {
      NextResponse: { json: (body, init = {}) => new Response(JSON.stringify(body), {
        ...init, headers: { "content-type": "application/json" },
      }) },
    };
    if (name === "@/lib/server/supabaseAdmin") return {
      getSupabaseAdmin: () => ({ from(table) {
        assert.equal(table, "events");
        return { async upsert(row, options) {
          assert.equal(options.onConflict, "event_id");
          if (!databaseError) inserted.push(row);
          return { error: databaseError };
        } };
      } }),
    };
    if (name === "@/lib/server/serverVisitAnalytics") return visitModule.exports;
    if (name === "@/lib/shadeSearch") return require("./free-service-test-runtime.cjs").runtime().load("lib/shadeSearch.ts");
    if (name === "crypto") return require("node:crypto");
    throw new Error(`Unexpected route dependency: ${name}`);
  },
}, { filename: routePath });

function request(body) {
  return new Request("https://camera-test.invalid/api/events", {
    method: "POST",
    headers: { "content-type": "application/json", "x-palevie-visitor": "camera-regression-test" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

(async () => {
  await emitterChecks();
  console.log("PASS every camera event is tracked by the real components at runtime");
  const resultEvents = ["color_match_result_viewed", "color_match_saved", "color_match_shared"];
  for (const name of [...cameraEvents, ...resultEvents]) {
    assert.ok(clientSource.includes(`"${name}"`), `${name} must be declared by the client`);
    const response = await routeModule.exports.POST(request({ name, props: { surface: "quiz" } }));
    assert.equal(response.status, 200, `${name} must be accepted`);
    assert.equal(inserted.at(-1).event_name, name, `${name} must reach storage`);
    assert.equal(inserted.at(-1).visitor_id, "camera-regression-test");
    console.log(`PASS ${name}: accepted and stored`);
  }
  const beforeSearch = inserted.length;
  for (const q of ["name@example.test", "123-456"]) {
    const response = await routeModule.exports.POST(request({ name: "shade_search", props: { q, results: 0 } }));
    assert.equal((await response.json()).ignored, true);
  }
  assert.equal(inserted.length, beforeSearch, "Sensitive search queries must not reach storage");
  await routeModule.exports.POST(request({ name: "shade_search", props: { q: "  Rare Beauty Happy ", results: 3 } }));
  assert.equal(inserted.at(-1).props.q, "rare beauty happy");
  assert.equal(inserted.at(-1).props.results, 3);
  console.log("PASS shade_search normalizes safe input and discards sensitive queries");

  const beforeInvalid = inserted.length;
  assert.equal((await routeModule.exports.POST(request({ name: "unrecognized_event" }))).status, 400);
  assert.equal((await routeModule.exports.POST(request("not-json"))).status, 400);
  assert.equal(inserted.length, beforeInvalid, "Invalid events must not reach storage");
  console.log("PASS unknown and malformed events remain rejected");

  const beforeOversized = inserted.length;
  const oversized = await routeModule.exports.POST(request({ name: "drape_camera_error", props: { text: "x".repeat(12001) } }));
  assert.equal(oversized.status, 413, "Oversized properties must be rejected");
  assert.equal(inserted.length, beforeOversized, "Oversized events must not reach storage");
  console.log("PASS oversized properties remain rejected");

  databaseError = { message: "simulated storage failure" };
  assert.equal((await routeModule.exports.POST(request({ name: "drape_camera_started" }))).status, 503);
  console.log("PASS storage failure remains a 503");
  console.log("Camera analytics regression tests passed; no external data was written.");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
