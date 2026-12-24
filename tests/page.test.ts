// Reads the page as plain HTML, with no browser. Taps and refreshes are not tested here.
// "In part" means: we check the style rule that hides the items, not a real tap.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import * as itemsModule from "../app/items.ts";

// Node cannot read .tsx, so turn the page into plain JavaScript first.
const js = ts.transpileModule(readFileSync("app/page.tsx", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
}).outputText;
const load = createRequire(import.meta.url);
const page = { exports: {} as { default: () => ReactElement } };
new Function("require", "module", "exports", js)((id: string) => (id === "./items" ? itemsModule : load(id)), page, page.exports);

const html = renderToStaticMarkup(page.exports.default());
const words = (part: string) => part.split(/<[^>]+>/).map((s) => s.trim()).filter(Boolean);
const text = words(html);

// Every tag with its parent. The rule that hides items uses "~", which only works between tags with the same parent.
type Tag = { name: string; open: string; parent?: Tag };
const tags: Tag[] = [];
let parent: Tag | undefined;
for (const [open, end, name] of html.matchAll(/<(\/?)(\w+)[^>]*>/g)) {
  if (end) {
    parent = parent?.parent;
    continue;
  }
  const tag: Tag = { name, open, parent };
  tags.push(tag);
  if (!open.endsWith("/>")) parent = tag;
}
const attr = (open: string, name: string) => open.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const inputs = tags.filter((t) => t.name === "input");
const isOn = (input?: Tag) => /\schecked(=|\s|\/|>)/.test(input?.open ?? "");

const cards = (html.match(/<li[\s\S]*?<\/li>/g) ?? []).map((card) => {
  const lines = words(card);
  const isNew = lines.includes("New");
  const isUsed = lines.some((l) => /^(Used|Open box|Refurbished|Like new|Good|Fair|Faulty or for parts)\b/.test(l));
  return { isNew, isUsed, group: card.match(/data-group="(\w+)"/)?.[1] };
});

const choices = (html.match(/<label[\s\S]*?<\/label>/g) ?? []).map((label) => {
  // Tapping a label turns on the input that its "for" points to.
  const input = inputs.find((i) => attr(i.open, "id") === (attr(label, "for") ?? "no for"));
  return { text: words(label).join(" "), value: input && attr(input.open, "value"), on: isOn(input), input };
});

// Only a plain <style> in the page counts. A rule in the style file can get lost.
const css = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(([, rules]) => rules.replace(/\/\*[\s\S]*?\*\//g, "")).join("\n");
const list = tags.find((t) => t.name === "ul");

// From the word on the button, to its input, to the rule, to the items. If one link is broken, nothing is hidden.
const hides = (choice: string, group: string) => {
  const input = choices.find((c) => c.text.toLowerCase().startsWith(`${choice} `))?.input;
  if (!input || !list || attr(input.open, "id") !== choice) return false;
  if (input.parent !== list.parent || tags.indexOf(input) > tags.indexOf(list)) return false;
  if (tags.some((t) => t.name === "li" && t.parent !== list)) return false;
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].some(
    ([, selectors, body]) =>
      /display:\s*none/.test(body) && selectors.split(",").some((s) => s.trim() === `#${choice}:checked ~ ul [data-group="${group}"]`),
  );
};

test("in part: New has a rule that hides every Used item", () => {
  assert.ok(hides("new", "used"), "no style rule hides Used items when New is on");
  assert.ok(!hides("new", "new"), "New hides its own item");
  for (const card of cards.filter((c) => c.isUsed)) assert.equal(card.group, "used");
});

test("the first words are the test site warning", () => {
  assert.equal(text[0], "Test site. Everything here is made up.");
});

test("every item says New or Used, one New and two Used", () => {
  assert.equal(cards.length, 3);
  for (const card of cards) assert.notEqual(card.isNew, card.isUsed, "an item has no word, or both");
  assert.equal(cards.filter((c) => c.isNew).length, 1);
});

test("in part: Used has a rule that hides the New item", () => {
  assert.ok(hides("used", "new"), "no style rule hides the New item when Used is on");
  assert.ok(!hides("used", "used"), "Used hides its own items");
  for (const card of cards.filter((c) => c.isNew)) assert.equal(card.group, "new");
});

test("in part: the numbers are true", () => {
  const used = cards.filter((c) => c.isUsed).length;
  const fresh = cards.filter((c) => c.isNew).length;
  assert.deepEqual(choices.map((c) => c.text), [`All ${cards.length}`, `New ${fresh}`, `Used ${used}`]);
  assert.deepEqual([cards.length, fresh, used], [3, 1, 2]);
});

test("only All is on when the page opens", () => {
  assert.deepEqual(choices.filter((c) => c.on).map((c) => [c.text.split(" ")[0], c.value]), [["All", "all"]]);
  assert.equal(inputs.filter(isOn).length, 1, "an input without a label is on too");
});

test("the helper line has the right words", () => {
  assert.equal(text.filter((t) => t === "Used includes open box and refurbished.").length, 1);
});

test("the line about buying and selling is between the warning and the choices", () => {
  const line = text.indexOf("Buy and sell anything, new or used.");
  const firstChoice = text.findIndex((t) => /^All\b/.test(t));
  assert.ok(line > text.indexOf("Test site. Everything here is made up."), "missing, or above the warning");
  assert.ok(line < firstChoice, "below the choices");
});

test("each warranty says it is the seller's word, or there is none", () => {
  assert.deepEqual(text.filter((t) => /warranty/i.test(t)), [
    "Seller says: 12-month warranty from the maker",
    "Seller says: 3-month warranty from the shop",
    "No warranty",
  ]);
});

test("the layout adds no words of its own", () => {
  assert.match(readFileSync("app/layout.tsx", "utf8"), /<body>\{children\}<\/body>/);
});

test("one rule hides items, and nothing can beat it", () => {
  assert.doesNotMatch(css, /@/, "the rule only works on some screens");
  const all = html + readFileSync("app/globals.css", "utf8");
  assert.deepEqual(all.match(/display:\s*none|!important|visibility:|\sstyle=|\shidden(?==|>)/g), ["display: none"]);
});

test("the choices are one radio group", () => {
  const seen = inputs.map(({ open }) => [attr(open, "type"), attr(open, "name"), /\sdisabled/.test(open)]);
  assert.deepEqual(seen, inputs.map(() => ["radio", "show", false]));
});

test("a New item has no fault, every fault shows, every item says Not checked", () => {
  for (const { condition, fault } of itemsModule.items) if (fault) assert.ok(condition !== "new" && text.includes(fault), fault);
  assert.equal(text.filter((t) => t === "Not checked").length, cards.length);
});
