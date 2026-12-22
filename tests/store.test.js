"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const store = require("../store.js");
const products = require("../catalog.js");
const root = path.resolve(__dirname, "..");
const items = [
  { id: 8, name: "Cotton Shirt", category: "clothing", color: "Ivory", cents: 10005 },
  { id: 4, name: "City Boot", category: "footwear", color: "Black", cents: 999 },
  { id: 7, name: "Silk Shirt", category: "clothing", color: "Black", cents: 9499 },
];

test("the catalog has unique persistent IDs, valid labels, prices and matching WebP assets", () => {
  const ids = new Set();
  assert.ok(products.length);
  for (const item of products) {
    assert.ok(Number.isSafeInteger(item.id) && item.id > 0);
    assert.ok(!ids.has(item.id), "Duplicate ID " + item.id);
    ids.add(item.id);
    for (const field of ["name", "category", "color"]) assert.ok(item[field].trim());
    assert.ok(Number.isSafeInteger(item.cents) && item.cents > 0);
    const file = fs.readFileSync(path.join(root, "assets", "products", item.id + ".webp"));
    assert.equal(file.toString("ascii", 8, 12), "WEBP");
  }
});

test("all local scripts, icons, styles and anchor targets exist", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (ref.startsWith("#")) assert.ok(ids.includes(ref.slice(1)), "Missing target " + ref);
    else if (!ref.startsWith("https://")) assert.ok(fs.existsSync(path.join(root, ref)), ref);
  }
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  for (const [, asset] of styles.matchAll(/url\("([^"]+)"\)/g)) {
    assert.ok(fs.existsSync(path.join(root, asset)), asset);
  }
});

test("each category returns all and only its products", () => {
  const cats = new Set(products.map(item => item.category));
  for (const category of cats) {
    assert.deepEqual(store.select(products, { category }), products.filter(p => p.category === category));
  }
});

test("word matching uses names, colors and categories independent of case and order", () => {
  assert.deepEqual(store.select(items, { query: "  BLACK   shirt  clothing " }), [items[2]]);
  assert.deepEqual(store.select(items, { query: "   " }), items);
});

test("a category and query intersect, including empty results", () => {
  assert.deepEqual(store.select(items, { category: "footwear", query: "shirt" }), []);
  assert.deepEqual(store.select(items, { category: "footwear", query: "black" }), [items[1]]);
});

test("prices sort numerically and leave the featured order untouched", () => {
  const ids = sort => store.select(items, { sort }).map(p => p.id);
  assert.deepEqual(ids("asc"), [4, 7, 8]);
  assert.deepEqual(ids("desc"), [8, 7, 4]);
  assert.deepEqual(ids(""), [8, 4, 7]);
});

test("the same item increments one line without changing the previous bag", () => {
  const one = store.change({}, 8, 1);
  const two = store.change(one, 8, 1);
  assert.deepEqual(one, { 8: 1 });
  assert.deepEqual(two, { 8: 2 });
  assert.equal(store.summarize(two, items).lines.length, 1);
});

test("decreasing to zero and removing all units both drop the line", () => {
  const bag = store.change({ 7: 1, 4: 3 }, 4, -3);
  assert.deepEqual(bag, { 7: 1 });
  assert.deepEqual(store.change(bag, 7, -1), {});
  assert.deepEqual(store.change({}, 4, -1), {});
});

test("quantities are bounded and invalid IDs and deltas do not mutate the bag", () => {
  const full = { 8: store.limit };
  assert.deepEqual(store.change(full, 8, 1), full);
  assert.deepEqual(store.change(full, 8, 0.5), full);
  assert.deepEqual(store.change(full, -1, 1), full);
  assert.deepEqual(store.change(full, "constructor", 1), full);
});

test("cent totals remain exact across items and quantities", () => {
  const summary = store.summarize({ 8: 2, 4: 1 }, items);
  assert.equal(summary.count, 3);
  assert.equal(summary.cents, 21009);
  assert.deepEqual(summary.lines.map(l => l.subtotal), [20010, 999]);
});

test("a bag survives a JSON round trip and a price update", () => {
  const raw = JSON.stringify({ 8: 2, 4: 1 });
  const updated = [{ ...items[0], cents: 5000 }, items[1]];
  const restored = store.restore(raw, updated);
  assert.deepEqual(restored, { 8: 2, 4: 1 });
  assert.equal(store.summarize(restored, updated).cents, 10999);
});

test("corrupt, missing and non-object storage start an empty bag", () => {
  for (const raw of [null, "", "[", "0", "false", '"text"', "[1,2,3,4,5]"]) {
    assert.deepEqual(store.restore(raw, items), {});
  }
});

test("stale products, invalid quantities and extra fields are ignored", () => {
  const raw = '{"8":1,"7":2,"4":1,"100":1,"cents":1,"__proto__":{"polluted":true}}';
  assert.deepEqual(store.restore(raw, items.slice(0, 2)), { 8: 1, 4: 1 });
  for (const qty of [0, -1, true, "1", 1.5, store.limit + 1, {}, null]) {
    assert.deepEqual(store.restore(JSON.stringify({ 8: qty, 4: 1 }), items), { 4: 1 });
  }
});

test("filtering the catalog does not change bag totals", () => {
  const bag = store.change({}, 8, 1);
  const before = store.summarize(bag, items);
  assert.deepEqual(store.select(items, { category: "footwear" }), [items[1]]);
  assert.deepEqual(store.summarize(bag, items), before);
});

test("storage access denied leaves the current bag available in memory", () => {
  const storage = store.bagStorage(items, () => { throw new Error("Access denied"); });
  assert.equal(storage.read(), null);
  const bag = store.change({}, 8, 2);
  assert.equal(storage.write(bag), false);
  assert.equal(store.summarize(bag, items).cents, 20010);
});

test("a write quota error does not discard items loaded successfully", () => {
  const storage = store.bagStorage(items, () => ({
    getItem: () => '{"4":1}',
    setItem: () => { throw new Error("Quota exceeded"); },
  }));
  const updated = store.change(storage.read(), 4, 1);
  assert.equal(storage.write(updated), false);
  assert.deepEqual(updated, { 4: 2 });
});

test("working storage writes only the namespaced bag and restores it", () => {
  const values = new Map([["unrelated", "untouched"]]);
  const storage = store.bagStorage(items, () => ({
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  }));
  assert.deepEqual(storage.read(), {});
  assert.equal(storage.write({ 4: 2 }), true);
  assert.equal(values.get("aura.bag.v1"), '{"4":2}');
  assert.equal(values.get("unrelated"), "untouched");
  assert.deepEqual(storage.read(), { 4: 2 });
});
