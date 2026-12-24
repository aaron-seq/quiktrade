import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import test from "node:test";
import { conditions, groupOf, items, rupees, type Condition } from "../app/items.ts";

test("one new item, two used items", () => {
  const groups = items.map((item) => groupOf(item.condition)).sort();
  assert.deepEqual(groups, ["new", "used", "used"]);
});

test("only New is new. Open box and refurbished are used", () => {
  const all = Object.keys(conditions) as Condition[];
  assert.equal(all.length, 7);
  assert.deepEqual(all.filter((c) => groupOf(c) === "new"), ["new"]);
});

test("prices look Indian", () => {
  assert.equal(rupees(58900), "₹58,900");
  assert.equal(rupees(125000), "₹1,25,000");
});

test("the page makes no banned claim", () => {
  const files = globSync("app/**/*.{ts,tsx}");
  assert.ok(files.length >= 3);
  for (const file of files) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /verified|certified|genuine|guaranteed|assured/i, file);
  }
});
