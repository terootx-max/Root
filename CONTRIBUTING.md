# Contributing to AURA

Start by [running the storefront locally](README.md#run-locally). Most changes can be previewed by saving a file and refreshing the browser.

## Pick a small first change

- Check a phone layout at 320 or 390 pixels wide. If a control overlaps a product name, include the screen size and a cropped screenshot in a bug report.
- Add a search test using several words in a different order. Put sample items in the test fixture so the test does not depend on a particular catalog.
- Improve keyboard navigation. Show the sequence of keys that reproduces the problem and the expected focus position.

For a large change, describe the use case in [an issue](https://github.com/terootx-max/Root/issues/new/choose) so maintainers can discuss the scope.

## Add a product

1. In [catalog.js](catalog.js), choose a positive integer ID that has never been used. The example below uses 29. Check that it is still free before adding it.
2. Add the record inside the `products` array. Use integer US cents, a short color label and a lowercase category. The category controls are generated from these records.

   ```js
   { id: 29, name: "Linen Shirt", category: "clothing", color: "Sand", cents: 12500 },
   ```

3. Add a square image named `assets/products/29.webp` using the same ID. Use an image that you have permission to distribute with the project. Mention its source in your pull request.
4. Reload the page. Search for `sand linen`, open the details and add two shirts to the bag. Check for a **$250** subtotal.
5. If the sample assortment changes, update the counts and examples in the README. Refresh screenshots if the visible layout changes.

## Check your work

Run these commands from the repository root using Node.js and npm.

```sh
npm ci
npm test
git diff --check
```

For UI changes, also check these steps in a modern browser.

- Open the page at phone and desktop widths. Look for horizontal overflow, clipped controls and missing images.
- Use Tab and Enter to open a product. Press Escape and check that focus returns to the product.
- Combine a category with a search that has no matches. Choose **Clear filters** and verify that the full catalog returns.
- Run the [shopping example](README.md#try-the-catalog) over HTTP. Remove a line, then remove the last item. Downloading an empty bag should be disabled.
- If your change affects storage, block site storage in a test profile. Check that the bag works for the current page and explains why it cannot persist.

## Send a pull request

1. Fork the repository if you need a writable copy. Create a short-lived branch for the change.
2. Keep related code, tests and documentation together. Keep the storefront usable without a build step.
3. State what changed and how you verified it. Include before and after screenshots for visible changes.
4. Remove private customer information, credentials and unrelated generated files before committing.

[Project license](LICENSE) · [Development roadmap](ROADMAP.md)
