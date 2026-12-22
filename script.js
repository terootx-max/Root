"use strict";

const $ = selector => document.querySelector(selector);
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 });
const price = cents => currency.format(cents / 100);
const label = value => value.charAt(0).toUpperCase() + value.slice(1);
const imagePath = item => "assets/products/" + item.id + ".webp";
const storage = store.bagStorage(products, () => window.localStorage);
const grid = $("#products-grid");
const bagDialog = $("#bag");
const detail = $("#detail");
const search = $("#search");
const category = $("#category");
const sort = $("#sort");
let bag = storage.read();
if (bag === null) {
  bag = {};
  $("#storage-warning").hidden = false;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(text, className, action, name) {
  const node = element("button", className, text);
  node.type = "button";
  if (name) node.setAttribute("aria-label", name);
  node.addEventListener("click", action);
  return node;
}

function thumbnail(item) {
  const image = element("img");
  image.alt = ""; // Adjacent text names the item and color.
  image.loading = "lazy";
  image.src = imagePath(item);
  return image;
}

// The same catalog drives the compact selector and the wide navigation.
for (const value of new Set(["", ...products.map(item => item.category)])) {
  const title = label(value) || "All";
  category.add(new Option(value ? title : "All categories", value));
  const filter = button(title, "category", () => {
    category.value = value;
    showProducts();
  });
  filter.value = value;
  $("#categories").append(filter);
}

function showProducts() {
  const visible = store.select(products, { category: category.value, query: search.value, sort: sort.value });
  for (const filter of $("#categories").children) {
    filter.setAttribute("aria-pressed", filter.value === category.value);
  }
  $("#results").textContent = visible.length + (visible.length === 1 ? " piece" : " pieces");
  $("#empty").hidden = visible.length > 0;
  grid.replaceChildren();
  for (const item of visible) {
    const card = element("article", "product");
    const view = button("", "view", () => viewItem(item));
    view.setAttribute("aria-haspopup", "dialog");
    const photo = element("span", "photo");
    photo.append(thumbnail(item));
    view.append(photo, element("span", "name", item.name), element("span", "color", item.color));
    const add = button("+", "quick-add", () => addItem(item), "Add " + item.name + " to bag");
    add.title = "Add to bag";
    card.append(view, element("span", "price", price(item.cents)), add);
    grid.append(card);
  }
}

search.addEventListener("input", showProducts);
sort.addEventListener("change", showProducts);
category.addEventListener("change", showProducts);
$("#reset").addEventListener("click", () => {
  search.value = category.value = sort.value = "";
  showProducts();
  search.focus();
});
$("#find").addEventListener("click", () => {
  $("#shop").scrollIntoView();
  search.focus({ preventScroll: true });
  search.select();
});

function viewItem(item) {
  $("#detail-image").src = imagePath(item);
  $("#detail-category").textContent = item.category;
  $("#detail-name").textContent = item.name;
  $("#detail-color").textContent = item.color;
  $("#detail-price").textContent = price(item.cents);
  const add = $("#detail-add");
  add.textContent = bag[item.id] === store.limit ? "View bag · limit reached" : "Add to bag";
  add.onclick = () => {
    detail.close();
    addItem(item);
  };
  detail.showModal();
}

function update(item, delta) {
  bag = store.change(bag, item.id, delta);
  $("#storage-warning").hidden = storage.write(bag);
  renderBag();
}

function addItem(item) {
  update(item, 1);
  bagDialog.showModal();
}

function lineItem({ item, qty, subtotal }) {
  const line = element("li", "line");
  const info = element("div", "line-info");
  const controls = element("div", "quantity");
  const less = button("−", "", () => update(item, -1), "Decrease " + item.name);
  const more = button("+", "", () => update(item, 1), "Increase " + item.name);
  less.id = "less-" + item.id;
  more.id = "more-" + item.id;
  more.disabled = qty >= store.limit;
  controls.append(less, element("span", "", qty), more);
  if (more.disabled) controls.append(element("small", "", "Limit reached"));
  info.append(element("h3", "", item.name), element("span", "color", item.color), controls);
  const cost = element("div", "cost");
  const remove = button("Remove", "underlined", () => update(item, -qty), "Remove " + item.name);
  remove.id = "remove-" + item.id;
  cost.append(element("span", "", price(subtotal)), remove);
  line.append(thumbnail(item), info, cost);
  return line;
}

function renderBag() {
  const { lines, count, cents } = store.summarize(bag, products);
  const previous = $("#items").contains(document.activeElement) ? document.activeElement.id : "";
  $("#count").textContent = count;
  $("#open-bag").setAttribute("aria-label", "Shopping bag, " + count + (count === 1 ? " item" : " items"));
  $("#items").replaceChildren(...lines.map(lineItem));
  $("#empty-bag").hidden = count > 0;
  $("#download").disabled = count === 0;
  $("#subtotal").textContent = price(cents);
  if (previous) {
    const control = document.getElementById(previous);
    (control && !control.disabled ? control : $("#bag .close")).focus({ preventScroll: true });
  }
}

window.addEventListener("storage", event => {
  if (event.key === storage.key || event.key === null) {
    bag = store.restore(event.newValue, products);
    renderBag();
  }
});

$("#open-bag").addEventListener("click", () => bagDialog.showModal());
for (const dialog of [bagDialog, detail]) {
  dialog.querySelectorAll(".close").forEach(btn => btn.addEventListener("click", () => dialog.close()));
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });
}

function saveText(filename, text) {
  const link = element("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

$("#download").addEventListener("click", () => {
  const { lines, cents } = store.summarize(bag, products);
  const entries = lines.map(({ item, qty, subtotal }) =>
    qty + " × " + item.name + " (" + item.color + ")  " + price(subtotal));
  saveText("aura-bag.txt", ["AURA · Demo bag", "", ...entries, "", "Subtotal (USD) " + price(cents),
    "Sample catalog only. No order has been placed."].join("\n"));
});

$("#note").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  saveText("aura-draft.txt", ["AURA · Unsent draft", data.get("name"), data.get("email"), "", data.get("message")].join("\n"));
});
$("#note button").disabled = false;

const menu = $("#menu");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener("focusin", event => {
  if (event.target !== menu && !$("#links").contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});

showProducts();
renderBag();
