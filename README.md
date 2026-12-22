# AURA

A fashion storefront you can run by opening `index.html`. Use it to preview a collection on a phone or desktop, experiment with product filters, or learn how a shopping bag works in plain JavaScript.

[Download ZIP](https://github.com/terootx-max/Root/archive/refs/heads/main.zip) · [Run locally](#run-locally) · [Contribute](CONTRIBUTING.md) · [Roadmap](ROADMAP.md) · [MIT license](LICENSE)

![AURA desktop storefront with the collection search, category controls and first four products](docs/storefront.jpg)

## Run locally

Download the ZIP, extract the entire folder and open `index.html` in a modern browser. All product images, styles and scripts are bundled. There is no build step, API key or runtime dependency.

For predictable storage across reloads and tabs, serve the folder over HTTP. With Git and Python 3 installed, run these commands.

```sh
git clone https://github.com/terootx-max/Root.git
cd Root
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) and use Ctrl+C to stop the server.

## Try the catalog

The demo includes **28 sample products**, with four each in Clothing, Accessories, Footwear, Outerwear, Activewear, Intimates and Swimwear. Prices are in USD.

1. Search for `ivory shirt` and open the Premium Cotton Shirt. Add it to your bag.
2. Increase the quantity to two. The subtotal should be **$1,798**.
3. Continue shopping, clear the search, choose Footwear and sort by price from low to high.
4. Add the Luxury Sneakers using the **+** button. The three pieces should total **$3,097**.
5. Reload, open the bag and download a plain-text copy. Use Escape to close the bag.

<p>
  <img src="docs/mobile.jpg" alt="AURA on a phone with the category selector visible" width="250">
  <img src="docs/bag.jpg" alt="Mobile bag showing two shirts, one pair of sneakers and a 3,097 dollar subtotal" width="260">
</p>

## Customize a collection

Edit [catalog.js](catalog.js) to change product names, categories, colors and prices. Keep IDs stable so returning visitors see the same items in their bags. For example, the shirt costs $899, stored as 89900 cents.

```js
{ id: 2, name: "Premium Cotton Shirt", category: "clothing", color: "Ivory", cents: 89900 }
```

The corresponding photo lives at `assets/products/2.webp`. Replacing that file changes the thumbnail, detail view and bag image together. The [contribution guide](CONTRIBUTING.md#add-a-product) walks through adding a product and testing the change.

## What stays on the device

- The bag stores product IDs and quantities in `localStorage` under `aura.bag.v1`. Prices come from the current catalog. If storage is blocked, the bag stays in memory and a warning appears.
- Directly opened files can have different storage behavior across browsers. Use the local server for persistence tests.
- **Download draft** saves a text file on your device. It does not submit a message or save contact details to the bag.
- This is a front-end demo. It has no checkout, inventory service, user accounts or payment processing. The sample catalog and AI-generated fashion images are illustrative.

## Test and contribute

Use a current Node.js LTS release with npm. Node is only needed for the tests.

```sh
npm ci
npm test
```

The suite checks catalog records and images, local links, filtering, sorting, bag quantities, integer totals and recovery from invalid saved data. [GitHub Actions](https://github.com/terootx-max/Root/actions/workflows/node.js.yml) runs the tests on pushes and pull requests to `main`.

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Navigation, collection, dialogs and contact form |
| [styles.css](styles.css) | Layout, typography, small-screen controls and focus states |
| [catalog.js](catalog.js) | Product data and stable IDs |
| [store.js](store.js) | Filtering, sorting, bag updates and totals |
| [script.js](script.js) | Rendering, keyboard behavior, local storage and downloads |
| [tests/store.test.js](tests/store.test.js) | Automated checks using Node’s built-in test runner |

See [CONTRIBUTING.md](CONTRIBUTING.md) for first tasks and [ROADMAP.md](ROADMAP.md) for planned work. Report reproducible problems through [GitHub Issues](https://github.com/terootx-max/Root/issues/new/choose).

## License

AURA is available under the [MIT License](LICENSE).
