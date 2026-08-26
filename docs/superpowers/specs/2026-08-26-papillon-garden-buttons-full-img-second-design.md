# Papillon Garden — Buttons Full Img Second Design

## Objective

Create a new, reusable Shopify section that faithfully reproduces the approved Papillon Garden desktop and mobile campaign artwork while preserving merchant configurability, accessibility, responsive behavior, and performance.

The new section is independent from the existing `sections/section-buttons-full-img.liquid`. The original section must not be modified.

## Approved Visual References

The following files are the visual source of truth:

- `idea-系列全集/Papillon Garden/Papillon Garden宣传图/desktop-design.png`
- `idea-系列全集/Papillon Garden/Papillon Garden宣传图/mobile-design.png`
- `idea-系列全集/Papillon Garden/Papillon Garden宣传图/desktop-design-background.png`
- `idea-系列全集/Papillon Garden/Papillon Garden宣传图/mobile-design-background.png`
- `idea-系列全集/Papillon Garden/Papillon Garden宣传图/desktop-design-text.png`
- `idea-系列全集/Papillon Garden/Papillon Garden宣传图/mobile-design-text.png`

The complete desktop and mobile designs are QA references. The background and transparent text artwork are the configurable storefront layers.

## Section Architecture

Create a new section named `Buttons Full Img Second` with its own scoped stylesheet. It must not reuse or modify the original Buttons Full Img CSS or JavaScript selectors.

The section contains three visual layers:

1. A responsive background image selected in Shopify Theme Editor.
2. A transparent typography artwork selected separately for desktop and mobile.
3. A real HTML CTA link positioned over the button area represented in the reference artwork.

Desktop and mobile use separate source images and separate positioning rules. The mobile design must not be produced by cropping the desktop artwork.

## Theme Editor Settings

Expose only settings required for the approved design:

- Desktop background image.
- Mobile background image.
- Desktop transparent text artwork.
- Mobile transparent text artwork.
- CTA label, defaulting to `Explore the collection`.
- CTA link.
- CTA accessible label when more context is required.
- Section width mode: full width or page width.
- Optional entrance motion toggle, off by default.

The section must render a stable placeholder or gracefully omit missing layers when an image is not configured. Missing settings must not create broken image output.

## Responsive Composition

### Desktop

- Preserve the `1672:941` reference aspect ratio.
- Render the desktop background edge to edge within the selected width mode.
- Overlay the desktop transparent typography artwork at the same reference ratio.
- Hide the button portion embedded in the transparent artwork with a non-destructive CSS crop.
- Position the real CTA at approximately `left: 30.75%`, `top: 84.15%`, and `width: 38.5%`, with final values adjusted through screenshot comparison.
- Keep the CTA label on one line.

### Mobile

- Preserve the `941:1672` reference aspect ratio.
- Switch to the dedicated mobile background and mobile typography artwork.
- Hide the embedded mobile button portion with a mobile-specific CSS crop.
- Position the real CTA at approximately `left: 13.9%`, `top: 67.55%`, and `width: 72.2%`, with final values adjusted through screenshot comparison.
- Scale the label, decorative marks, spacing, and button height relative to the mobile section container rather than the full browser viewport.
- Prevent horizontal overflow and text wrapping at supported mobile widths.

## CTA Visual Design

The CTA must be a real `<a>` element, not part of a text image and not an invisible hotspot.

Its approved appearance includes:

- Warm ivory fill.
- Continuous burgundy outer polygon outline.
- Inset second outline and fine horizontal details.
- Symmetrical clipped ornamental corners.
- A decorative cross on both sides of the label.
- Letter-spaced uppercase label.
- Visible keyboard focus ring.
- Minimum practical touch target of 44 pixels.

The outline must use a two-layer polygon treatment so the clipped edges remain visible against the pale background.

## CTA Interaction

On pointer hover and keyboard focus:

- The button rises slightly.
- The outer outline darkens and gains a restrained glow.
- The label rises by approximately one pixel and expands its letter spacing.
- The left and right decorative crosses rotate in opposite directions.
- Desktop crosses may move outward by up to five pixels.
- Mobile crosses move by no more than one pixel to prevent polygon clipping.

Transitions should last approximately 260–280 ms and animate only transform, opacity, color, shadow, and letter spacing. `prefers-reduced-motion: reduce` disables translation and rotation while preserving a clear focus state.

## Content and Accessibility

The transparent artwork is decorative for visual fidelity, but it contains meaningful words. Supply equivalent semantic text in visually hidden HTML:

- Heading: `Papillon Garden`.
- Description: `A dreamy butterfly garden. Handmade beauty for your fingertips.`

The CTA remains exposed as a real accessible link. Decorative crosses must be hidden from assistive technology. Heading hierarchy must remain valid when the section is placed on a page.

## Image Delivery and Performance

- Use Shopify `image_url` and `image_tag` with responsive widths and explicit dimensions.
- Desktop and mobile sources must be selected through `<picture>` where appropriate.
- Preserve the section aspect ratio before images load to avoid layout shift.
- Do not load both full-resolution backgrounds when the browser only needs one source.
- Use eager loading only when the merchant identifies this as the first above-the-fold section; otherwise use lazy loading.
- Do not add third-party JavaScript or CSS libraries.

## Motion and JavaScript

The approved CTA animation is CSS-only. No JavaScript is required for the initial section.

If an optional entrance animation is included, it must remain CSS-only, be disabled by default, and respect reduced-motion preferences.

## Files Expected to Change During Implementation

- A new Liquid section under `sections/`.
- A new scoped CSS asset under `assets/`.
- A new focused Node test under `tests/`.
- A new reusable component-library folder under `shopify-section-library/sections/` containing source copies, usage documentation, dependencies, notes, and verified previews.

The existing `sections/section-buttons-full-img.liquid`, its SCSS source, and its compiled CSS must remain unchanged.

## Test Strategy

Implementation follows test-driven development:

1. Add a failing structural test for independent section naming and source isolation.
2. Add failing assertions for four responsive image settings, desktop/mobile picture behavior, and missing-image guards.
3. Add failing assertions for a real CTA link, accessible label, hidden semantic copy, and decorative `aria-hidden` marks.
4. Add failing assertions for scoped two-layer polygon styling, non-wrapping desktop label, mobile container-relative sizing, hover/focus animation, and reduced-motion behavior.
5. Implement the minimum Liquid and CSS required to pass each group.
6. Run the new focused test, existing Cart Drawer and Rewards tests, Liquid validation, `git diff --check`, and final clean-scope review.

## Visual QA

Compare rendered desktop and mobile screenshots against the complete reference images. Review:

- Background crop and focal point.
- Typography artwork scale and position.
- Absence of the embedded raster button.
- CTA width, height, position, polygon edges, and single-line label.
- Cross visibility before and during hover/focus.
- Mobile behavior at narrow supported widths.
- Keyboard focus and reduced-motion behavior.

No Shopify upload, Theme Dev Preview, production publish, or Admin mutation is part of local implementation unless separately authorized.

## Out of Scope

- Modifying the original Buttons Full Img section.
- Product hotspots, carousels, or chapter navigation.
- AI regeneration of the supplied Papillon Garden artwork.
- Editing products, collections, inventory, customers, payments, privacy settings, or global theme settings.
- GitHub push, PR creation, merge, Shopify upload, or publish without separate authorization.
