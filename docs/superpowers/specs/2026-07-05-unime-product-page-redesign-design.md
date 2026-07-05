# Unime Product Page Redesign Design

## Context

The product page redesign starts from commit `eabaaf1b9d65f0176cbea3b42a9f1f596cc04d04` on branch `feature/product-page-redesign`.

This baseline includes:

- `f713e8a565cb22fd0e94f1e9f78d6e21f7748c1c`: product card hover layout
- `eabaaf1b9d65f0176cbea3b42a9f1f596cc04d04`: eight-card slider vertical overflow fix

The local backup branches are:

- `backup/product-page-redesign-pre-impl-20260705`
- `backup/product-page-redesign-before-eabaaf1-20260705`

No Shopify theme push, theme publish, or merge to `main` is part of this work.

## Design Reference

The supplied design image shows a warm ivory product page with:

- Announcement/header area first
- Product detail section below the header
- Large product media gallery on the left
- Product purchase panel on the right
- Muted burgundy accents
- Clean option rows for size, shape, finish, and quantity
- Primary add-to-cart and secondary buy-now actions
- Compact trust/benefit row
- Product information accordions
- Complete Your Set product add-ons below the main product section

The implementation should make this a real Shopify product page, not a static image.

## Current Theme Structure

This theme does not currently include `templates/product.json` or `sections/main-product.liquid`. The product page is controlled by Horizon-style section and theme block files:

- `sections/product-information.liquid`: main product section and sticky add-to-cart
- `snippets/product-information-content.liquid`: product media/details grid
- `blocks/_product-media-gallery.liquid`: media gallery settings
- `snippets/product-media-gallery-content.liquid`: media gallery rendering
- `blocks/_product-details.liquid`: right-side details block container
- `blocks/product-title.liquid`: product title block
- `blocks/price.liquid`: product price block
- `blocks/variant-picker.liquid`: variant picker block
- `snippets/variant-main-picker.liquid`: accessible option rendering and selected variant JSON
- `blocks/buy-buttons.liquid`: Shopify product form, quantity, add-to-cart, accelerated checkout
- `blocks/accordion.liquid` and `blocks/_accordion-row.liquid`: product information accordions
- `sections/product-recommendations.liquid`: existing Shopify recommendation section

## Problems To Solve

1. Product content can visually overlap or compete with the fixed transparent header.
2. The product details page still reads like a generic Shopify layout rather than a Unime Nails editorial product page.
3. `blocks/buy-buttons.liquid` currently includes a hard-coded required `Preferred Paint Colour` line item property, which can block checkout for products that do not need it.
4. The existing recommendations section cannot fully match the supplied Complete Your Set design because it lacks custom image/text and curated add-on controls.
5. Product information content needs a clean reusable structure without manual per-product hardcoding.

## Proposed Architecture

### Main Product Page Shell

Add a scoped product page class, using the prefix `.unime-product-page`, to the product information section or an inner wrapper.

The product page shell will:

- Set a warm ivory/cream background.
- Add a safe top offset based on `--header-group-height` or `--header-height`.
- Keep the visual order as header, product detail section, product information, Complete Your Set.
- Scope all visual changes to product page selectors.

The first implementation should avoid editing header files. Header changes are allowed only if product-page scoped spacing cannot solve the overlap.

### Product Layout

Refine the existing product information grid rather than replacing it:

- Desktop: media gallery left, purchase panel right.
- Mobile: media first, product information and purchase controls below.
- Right panel can remain sticky on desktop if it does not overlap the header.
- Use stable responsive dimensions for gallery images and option buttons.

### Product Media

Preserve existing `media-gallery`, zoom, thumbnail, and variant media behavior.

Style changes should target the product page context only:

- Rounded media corners
- Warm neutral media background
- Thumbnail styling similar to the reference
- Mobile-safe spacing under the fixed header

### Product Purchase Panel

Preserve the native Shopify data flow:

- `product.selected_or_first_available_variant`
- `form 'product'`
- hidden `name="id"` variant input
- `variant-picker`
- `product-price`
- `quantity-selector`
- add-to-cart component
- accelerated checkout / buy-now component

The redesign will only alter layout and styling around these components.

### Product Options

Variant options remain generated from `product.options_with_values`.

The visual styling should present rows like:

- Size
- Shape
- Finish
- Color/version, when the product has that option

The labels should come from Shopify option names. No option values should be hardcoded.

Add a size chart quick guide link using a theme setting or page reference when possible.

### Custom Product Property

Remove the hard-coded required `Preferred Paint Colour` field from `blocks/buy-buttons.liquid`.

Use the existing `product-custom-property` block for optional personalization fields. This keeps the property configurable in the theme editor and avoids blocking products that do not need the field.

### Product Information Accordions

Use existing accessible accordion blocks where practical. Required rows:

- Description
- How It Works
- Sizing
- Shipping & Delivery
- Reviews
- Complete Your Set

Suggested content sources:

- Description: `product.description` or product metafield
- How It Works: theme editor rich text or metafield
- Sizing: page reference, size guide page, or metafield
- Shipping & Delivery: reusable page/policy block or theme editor rich text
- Reviews: app block or placeholder row
- Complete Your Set: link/anchor to the add-on section below

### Complete Your Set

Add a new scoped section, tentatively `sections/unime-complete-your-set.liquid`.

The section should support:

- Customizable image
- Customizable heading and text
- Curated product list or collection source
- Add-to-cart or quick-add button
- Warm ivory background and muted burgundy accents
- Horizontal add-on cards on desktop
- Stacked or horizontal-scroll cards on mobile

This section should not modify product card source files.

## Files Expected To Change

Likely files:

- `sections/product-information.liquid`
- `snippets/product-information-content.liquid`
- `blocks/buy-buttons.liquid`
- `assets/product-custom-fields.autostyle.css` or a new scoped product page CSS asset
- `sections/unime-complete-your-set.liquid`
- `locales/en.default.json`, only if new user-facing strings require translation keys

Possible but avoid unless necessary:

- `blocks/_product-media-gallery.liquid`
- `snippets/product-media-gallery-content.liquid`
- `blocks/accordion.liquid`
- `blocks/_accordion-row.liquid`

Do not modify:

- `sections/header.liquid`, unless product-page scoped spacing is not enough
- header, footer, menu, search, cart, checkout, customer account, payment, or policy files
- `assets/product-card.js`
- `snippets/product-card.liquid`
- `snippets/new-product-card.liquid`
- `sections/section-eight-card-slide.liquid`
- `assets/section-eight-card-slide.autostyle.css`
- `src/scss/entry/section-eight-card-slide.scss`
- `.env`, secrets, customer data, or payment settings

## Data Management

No product-specific page copy should be hardcoded into Liquid when it should be product data.

Reusable content should come from:

- Product title, price, sale price, variants, media, and availability
- Product description
- Product metafields
- Theme editor settings
- Page references for size guide or shipping content
- A curated product list or collection source for Complete Your Set

## Accessibility

The implementation must preserve:

- Accessible variant picker labels and keyboard behavior
- Native product form submit behavior
- Keyboard-accessible add-to-cart button
- Product image alt text from Shopify media
- Accessible size chart link text
- Accordion semantics based on `details` and `summary`

## Validation Plan

Before completion:

1. Confirm `git status` only shows expected product page files.
2. Run Shopify Liquid validation for changed theme files.
3. Run lightweight JSON/schema checks for edited schema blocks.
4. Verify no Shopify theme push or publish occurred.
5. Test desktop layout at wide viewport.
6. Test mobile layout at 375px, 390px, and 430px.
7. Test variant switching updates price, media, and hidden variant id.
8. Test add-to-cart success.
9. Test unavailable/sold-out variant state.
10. Test quantity selector and accelerated checkout visibility.
11. Verify product page content does not overlap the header.
12. Verify Complete Your Set cards render with selected products or fallback source.

## Rollback

If the implementation needs to be reverted locally, reset the product-page branch to:

`backup/product-page-redesign-pre-impl-20260705`

If the branch needs to return to the product-card-only baseline before the eight-card overflow fix, use:

`backup/product-page-redesign-before-eabaaf1-20260705`
