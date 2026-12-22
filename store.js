"use strict";

// Catalog, bag and storage helpers shared by the storefront and Node tests.
const store = (() => {
  const limit = 99;

  function select(items, { category = "", query = "", sort = "" } = {}) {
    const words = query.toLowerCase().trim().split(/\s+/);
    const matches = items.filter(item => {
      if (category && category !== item.category) return false;
      const label = [item.name, item.color, item.category].join(" ").toLowerCase();
      return words.every(word => label.includes(word));
    });
    if (sort === "asc") matches.sort((a, b) => a.cents - b.cents);
    if (sort === "desc") matches.sort((a, b) => b.cents - a.cents);
    return matches;
  }

  // Store IDs and quantities only. Never trust a cached price or a removed item.
  function restore(raw, items) {
    let saved;
    try {
      saved = JSON.parse(raw);
    } catch {
      return {};
    }
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    const bag = {};
    for (const { id } of items) {
      const qty = saved[id];
      if (Number.isInteger(qty) && qty > 0 && qty <= limit) bag[id] = qty;
    }
    return bag;
  }

  function change(bag, id, delta) {
    if (!Number.isSafeInteger(id) || id < 1 || !Number.isSafeInteger(delta)) return bag;
    const next = { ...bag };
    const qty = (bag[id] || 0) + delta;
    if (qty <= 0) delete next[id];
    else next[id] = Math.min(qty, limit);
    return next;
  }

  function summarize(bag, items) {
    const lines = [];
    let count = 0;
    let cents = 0;
    for (const item of items) {
      const qty = bag[item.id];
      if (!qty) continue;
      const subtotal = item.cents * qty;
      lines.push({ item, qty, subtotal });
      count += qty;
      cents += subtotal;
    }
    return { lines, count, cents };
  }

  // Accessing localStorage itself can throw. A write can also fail after a valid read.
  function bagStorage(items, getStorage) {
    const key = "aura.bag.v1";
    return {
      key,
      read() {
        try {
          return restore(getStorage().getItem(key), items);
        } catch {
          return null;
        }
      },
      write(bag) {
        try {
          getStorage().setItem(key, JSON.stringify(bag));
          return true;
        } catch {
          return false;
        }
      }
    };
  }

  return { limit, select, change, restore, summarize, bagStorage };
})();

if (typeof module !== "undefined") module.exports = store;
