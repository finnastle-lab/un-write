import test from "node:test";
import assert from "node:assert/strict";
import { analyse, RULESET_VERSION } from "../src/rules/index.ts";
import { score } from "../src/score.ts";
import { excludedRanges, applyExclusions, resolveOverlaps } from "../src/rules/exclusions.ts";
import { wordSwap } from "../src/rules/swaps.ts";
import type { Match } from "../src/rules/types.ts";

const match = (from: number, to: number, weight = 1): Match => ({
  from, to, weight, ruleId: "fixture", label: "fixture", category: "vocab", note: "test",
});

test("baseline version is explicit", () => {
  assert.equal(RULESET_VERSION, "v3.2026.08");
});

test("empty text has no flags and zero score", () => {
  assert.deepEqual(analyse(""), []);
  assert.equal(score("", []).score, 0);
});

test("short input is not assigned an AI-read score", () => {
  assert.equal(score("Just three words", analyse("Just three words")).score, 0);
});

test("ordinary sentence does not trigger a manufactured phrase", () => {
  assert.equal(analyse("The dog slept by the door.").filter(m => m.category === "phrase").length, 0);
});

test("summarising phrase is detected", () => {
  assert.ok(analyse("In conclusion, the evidence is limited.").some(m => m.ruleId === "summarising"));
});

test("vendor opener is detected", () => {
  assert.ok(analyse("In today's digital landscape, the shop changed.").some(m => m.ruleId === "vendor-opener"));
});

test("pseudo-cleft opener is detected", () => {
  assert.ok(analyse("What matters here is accuracy.").some(m => m.ruleId === "pseudo-cleft"));
});

test("URL exclusion prevents flags", () => {
  const text = "https://example.org/in-conclusion";
  assert.equal(analyse(text).length, 0);
});

test("inline code exclusion wins", () => {
  const text = "Please keep `in conclusion` as code.";
  assert.equal(analyse(text).filter(m => m.ruleId === "summarising").length, 0);
});

test("fenced code exclusion wins", () => {
  const text = "Example:\n```\nin conclusion\n```";
  assert.equal(analyse(text).filter(m => m.ruleId === "summarising").length, 0);
});

test("excluded ranges remove partially overlapping matches", () => {
  const text = "See `in conclusion` here.";
  const from = text.indexOf("in conclusion");
  assert.equal(applyExclusions([match(from, from + 13)], text).length, 0);
  assert.ok(excludedRanges(text).length > 0);
});

test("overlaps prefer heavier matches and output is sorted", () => {
  const result = resolveOverlaps([match(5, 10, 1), match(4, 9, 3), match(0, 2, 1)]);
  assert.deepEqual(result.map(({from, to}) => [from, to]), [[0, 2], [4, 9]]);
});

test("safe swaps preserve initial capitals", () => {
  const swap = wordSwap({ leverage: "use" });
  assert.equal(swap("Leverage"), "Use");
  assert.equal(swap("leverage"), "use");
});

test("unknown swaps stay undefined", () => {
  assert.equal(wordSwap({ leverage: "use" })("unlisted"), undefined);
});

test("score breakdown matches flags and remains in range", () => {
  const text = "In conclusion, this was a robust and pivotal finding.";
  const matches = analyse(text);
  const result = score(text, matches);
  assert.equal(result.flagCount, matches.length);
  assert.ok(result.score >= 0 && result.score <= 100);
  assert.equal(Object.values(result.byCategory).reduce((sum, n) => sum + n, 0), matches.length);
});
