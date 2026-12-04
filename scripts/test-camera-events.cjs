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

// Each camera event must still be emitted by the UI, not just declared/allowed.
const emitters = {
  drape_mode_selected: ["components/ColorDrapingClient.tsx", "components/QuizClient.tsx"],
  drape_camera_requested: ["components/CameraDrape.tsx"],
  drape_camera_permission_granted: ["components/CameraDrape.tsx"],
  drape_camera_started: ["components/CameraDrape.tsx"],
  drape_camera_error: ["components/CameraDrape.tsx"],
  drape_camera_color_switched: ["components/CameraDrape.tsx"],
};
for (const name of cameraEvents) {
  const files = emitters[name];
  assert.ok(files, `Add an emitter entry for ${name}`);
  assert.ok(files.some(f => fs.readFileSync(path.join(root, f), "utf8").includes(`"${name}"`)),
    `${name} must be emitted by one of: ${files.join(", ")}`);
}
console.log("PASS every camera event is emitted by the UI");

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
  for (const name of cameraEvents) {
    assert.ok(clientSource.includes(`"${name}"`), `${name} must be declared by the client`);
    const response = await routeModule.exports.POST(request({ name, props: { surface: "quiz" } }));
    assert.equal(response.status, 200, `${name} must be accepted`);
    assert.equal(inserted.at(-1).event_name, name, `${name} must reach storage`);
    assert.equal(inserted.at(-1).visitor_id, "camera-regression-test");
    console.log(`PASS ${name}: accepted and stored`);
  }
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
