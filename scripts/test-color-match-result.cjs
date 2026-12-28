const assert = require("node:assert/strict");
const { runtime } = require("./free-service-test-runtime.cjs");

const { colorMatchResult } = runtime().load("lib/colorMatchResult.ts");
const result = colorMatchResult({ step: 4, picks: [
  { index: 1, assessment: "better" },
  { index: 0, assessment: "worse" },
  null,
  { index: 1, assessment: "better" },
] });
assert.equal(result.headline, "You liked cool rose and charcoal on you.");
assert.equal(result.better.map(color => color.hex).join(","), "#CA6D9A,#494954");
assert.equal(result.worse[0].label, "Soft ivory");
assert.equal(result.alternatives[0].label, "Pure white");
const unsure = colorMatchResult({ step: 4, picks: [null, null, null, null] });
assert.equal(unsure.headline, "It’s okay to be unsure.");
assert.equal(unsure.better.length + unsure.worse.length + unsure.alternatives.length, 0);
assert.equal(colorMatchResult({ step: 1, picks: [{index: 0, assessment: "worse"}] }).headline,
  "You marked peach coral as looking worse on you.");
console.log("PASS color match result: explicit votes, alternatives, and all unsure");
