# AURA development roadmap

AURA is a small storefront for previewing a fashion collection and learning browser-side commerce interactions. Opening `index.html` should remain a supported way to explore the sample catalog.

## Available now

- A responsive catalog with local images, product details, category filters, text search and price sorting.
- A browser-local shopping bag with quantity controls, cross-tab updates, subtotals and a text export.
- A local contact draft, keyboard-accessible dialogs and an in-memory fallback when browser storage is unavailable.
- Automated Node.js tests and a [manual browser checklist](CONTRIBUTING.md#check-your-work).

## Next improvements

| Proposal | How to verify it |
| --- | --- |
| Share a filtered collection | Open a copied URL in a fresh tab and recover the selected category, query and sort order without copying bag contents. |
| Add optional size variants | Add two sizes of one garment, change their quantities independently and restore them after reload. |
| Improve image descriptions | Distinguish products by shape, texture and color with a screen reader without repeating the entire card. |
| Automate browser checks | Exercise the collection, keyboard navigation, storage fallback and bag download at both phone and desktop widths. |

## Longer-term exploration

An optional catalog and inventory API could support live collections. A real checkout would need a server that verifies prices and stock, plus a separate payment integration. The demo currently takes no orders or payments.

These are proposals. To suggest a priority, [open an issue](https://github.com/terootx-max/Root/issues/new/choose) with the task you want to complete and a way to test it.
