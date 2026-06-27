# Product Card Style 1 Backup

This folder preserves the current Unime Nails product card implementation before starting the image-overlay product card redesign.

## Source

- Branch created for new work: `feature/unime-product-card-image-overlay`
- Baseline commit before this backup folder was added: `1978f74`
- Backup purpose: keep a restorable copy of the current product card style where the image sits above a centered product title and price area.

## Files Backed Up

- `snippets/product-card.liquid`
- `snippets/new-product-card.liquid`
- `snippets/unime-product-badges.liquid`
- `snippets/stylesheets.liquid`
- `assets/unime-product-card.autostyle.css`
- `assets/section-eight-card-slide.autostyle.css`
- `sections/section-eight-card-slide.liquid`
- `sections/product-recommendations.liquid`
- `blocks/product-card.liquid`
- `blocks/_product-card.liquid`
- `blocks/_product-card-gallery.liquid`
- `blocks/_featured-product.liquid`

## Notes

- Badge logic and badge styling are included for reference only and should remain unchanged in the next product card redesign.
- `snippets/product-card.liquid` is used by shared product card blocks across collection/product-list contexts.
- `snippets/new-product-card.liquid` is used by the Eight Card Slide and product recommendations context found during inspection.
- Product pricing should continue to use Shopify money filters so Markets / presentment currency can handle currency display.

## Restore Guide

To restore a file manually, copy the matching file from this backup folder back to its original theme path.
