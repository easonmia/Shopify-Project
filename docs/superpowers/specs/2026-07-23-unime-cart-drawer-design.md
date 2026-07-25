# Unime Cart Drawer Design

## Goal

Redesign the existing Horizon cart drawer to match the supplied Unime Nails desktop and mobile references while retaining Shopify's existing dialog, AJAX cart, discount, quantity, removal, section-rendering, and quick-add behavior.

## Scope

The implementation is limited to the cart drawer rendered from `snippets/header-actions.liquid`. The cart page must keep its existing layout and behavior. No header navigation, footer, collection card, product page, checkout, GitHub, or published Shopify theme changes are included.

The existing `feature/cart-drawer` branch at base commit `0991ea505a93b8ae5a5400b09caf7ba7fc0c0842` is the rollback boundary. No automatic commit, push, pull request, merge, or theme publish is permitted.

## Architecture

The cart drawer remains a single Horizon `cart-drawer-component` containing the existing `cart-items-component`. Cart updates continue to request the native header section, but the drawer morphs only its `cart-items-component` when that target is available. The existing full-section morph remains the fallback.

Two focused Liquid snippets are added:

- `unime-cart-threshold.liquid` owns threshold calculation, accessible progress markup, merchant-configured copy, and state attributes.
- `unime-cart-recommendations.liquid` owns the selected-product/collection fallback source, in-cart filtering, compact cards, and reuse of the native `quick-add` snippet.

Drawer-only output changes in shared cart snippets are guarded by the existing `drawer_context` parameter. The cart page receives no new classes, rows, labels, or actions.

## Drawer Structure

The drawer uses the existing dialog and focus-management system.

1. Compact sticky close row with a visually hidden “Your Cart (N)” dialog heading.
2. Single vertically scrollable body.
3. Compact reward threshold panel.
4. Existing cart item list with drawer-only editorial styling.
5. Existing estimated total and tax note without drawer discount, subtotal, or shipping rows.
7. Checkout and close-drawer “Continue shopping” actions.
8. Recommended products inside the scrollable body.

Desktop width defaults to approximately 520px. Mobile width is almost the full viewport. The recommendation row becomes horizontally scrollable below 750px without causing page-level overflow.

## Threshold Calculation

`settings.unime_cart_reward_threshold` is entered in whole active-currency units and multiplied by 100 to match Shopify cart values. Shopify documents cart totals in the customer's presentment currency subunit, including the appended hundredths used for zero-subunit currencies.

The calculation uses:

- total: `cart.total_price`
- threshold: merchant amount × 100
- remaining: `threshold - total`, floored at zero
- percentage: `(total × 100) / threshold`, rounded and clamped to `0..100`

Formatted threshold and remaining amounts use Shopify money filters and follow the existing cart currency-code setting. No currency symbol or current cart amount is hardcoded.

If the threshold is zero or invalid, the component uses a safe completed fallback without division.

## Threshold States

- Empty/initial: cart total is zero, empty-cart message, 0%, reward icon, no glow.
- Below threshold: remaining amount replaces `{{ amount }}`, partial burgundy fill, dynamic percentage, no glow.
- Reached: success message, 100%, success icon, and a continuously visible rose-gold breathing glow when enabled.

The existing section response updates the Liquid result after add, remove, quantity change, or recommended-product quick add.

`assets/cart-drawer.js` observes threshold state changes. It keeps the previous reached state outside the morphed DOM, adds a temporary `is-unlocking` class on a false-to-true transition, and adds `is-glow-exiting` for 1200ms on a true-to-false transition. While reached, CSS keeps a 2600ms rose-gold breathing glow active. Reduced-motion users receive the semantic success state with a static glow.

## Cart Items

Existing images, prices, line discounts, quantity selectors, removal buttons, error regions, and item subtotals remain authoritative.

In drawer context only:

- cart images are 96–132px depending on viewport width;
- option names such as Size, Shape, and Colour become visibly paired with their values;
- separators, spacing, remove placement, focus styling, and typography match the reference;
- long titles and multiple options wrap without horizontal overflow.

## Simplified Summary

Drawer context intentionally omits discount controls, subtotal, and shipping rows. It retains the existing estimated total using `cart.total_price`, the tax note, checkout action, and the secondary action that closes the drawer through the existing dialog component. Cart-page discount and summary behavior remains unchanged.

## Recommendations

The merchant selects recommended products in Theme settings. A selected product list is used first; a selected collection is the fallback when the product list is blank.

Products already in the cart are omitted when the merchant enables that option. Rendering stops at the configured maximum.

Each card uses real product media, title, price, URL, availability, and the existing `quick-add` snippet:

- simple/selected variants submit through `product-form-component`;
- products requiring choices open the existing quick-add dialog;
- native loading, disabled, error, live-region, duplicate-submit protection, cart events, cart count update, and section morphing are retained.

## Theme Editor

Global Theme settings receive two clearly named groups.

### Cart reward progress

Controls include enablement, threshold, reward label, empty/below/success messages, percentage and icon visibility, panel/track/fill/icon/glow colors, glow enablement/intensity/duration/spread/opacity/persistence/sweep, padding, radius, progress height, spacing, alignment, and mobile text size.

The below-threshold message supports the literal `{{ amount }}` placeholder.

Exact setting IDs:

- `unime_cart_reward_enabled`
- `unime_cart_reward_threshold`
- `unime_cart_reward_label`
- `unime_cart_reward_before_message`
- `unime_cart_reward_empty_message`
- `unime_cart_reward_success_message`
- `unime_cart_reward_show_percentage`
- `unime_cart_reward_show_icon`
- `unime_cart_reward_show_success_icon`
- `unime_cart_reward_panel_background`
- `unime_cart_reward_text_color`
- `unime_cart_reward_border_color`
- `unime_cart_reward_track_color`
- `unime_cart_reward_fill_color`
- `unime_cart_reward_icon_color`
- `unime_cart_reward_success_icon_color`
- `unime_cart_reward_glow_color`
- `unime_cart_reward_glow_enabled`
- `unime_cart_reward_glow_intensity`
- `unime_cart_reward_animation_duration`
- `unime_cart_reward_glow_spread`
- `unime_cart_reward_glow_opacity`
- `unime_cart_reward_keep_glow`
- `unime_cart_reward_light_sweep`
- `unime_cart_reward_panel_padding`
- `unime_cart_reward_border_radius`
- `unime_cart_reward_bar_height`
- `unime_cart_reward_top_spacing`
- `unime_cart_reward_bottom_spacing`
- `unime_cart_reward_text_alignment`
- `unime_cart_reward_mobile_text_size`

### Cart drawer recommendations

Controls include enablement, heading, view-all copy/link, selected products, fallback collection, maximum products, quick add, price, in-cart filtering, desktop columns, mobile card width, colors, border, and section spacing.

Exact setting IDs:

- `unime_cart_recommendations_enabled`
- `unime_cart_recommendations_heading`
- `unime_cart_recommendations_view_all_text`
- `unime_cart_recommendations_view_all_link`
- `unime_cart_recommendation_products`
- `unime_cart_recommendation_collection`
- `unime_cart_recommendations_max_products`
- `unime_cart_recommendations_quick_add`
- `unime_cart_recommendations_show_price`
- `unime_cart_recommendations_hide_in_cart`
- `unime_cart_recommendations_desktop_columns`
- `unime_cart_recommendations_mobile_card_width`
- `unime_cart_recommendations_background`
- `unime_cart_recommendations_text_color`
- `unime_cart_recommendations_button_color`
- `unime_cart_recommendations_border_color`
- `unime_cart_recommendations_spacing`

## Accessibility

- Existing native dialog semantics, ESC behavior, focus entry, focus return, and close button are preserved.
- Progress exposes `role="progressbar"`, `aria-valuemin`, `aria-valuemax`, and dynamic `aria-valuenow`.
- Threshold messaging uses a polite live region, and success is conveyed by text/icon rather than glow alone.
- Quantity, removal, discount, recommendation, and close controls retain accessible names.
- Focus-visible states are present, the mobile row is keyboard-scrollable, and all new motion respects `prefers-reduced-motion`.

## Validation

Automated tests verify the drawer-only integration, threshold math contract, three states, accessibility attributes, one-time animation hooks, recommendation sourcing, native quick-add reuse, Theme Editor settings, localization keys, and scoped selectors.

Validation then runs:

- Node test suite;
- JavaScript module syntax checks;
- JSON parsing for edited locale/schema files;
- Shopify theme validation for edited files;
- `git diff --check`;
- isolated unpublished Development Theme preview;
- desktop and mobile interaction/screenshot QA against the supplied references.
