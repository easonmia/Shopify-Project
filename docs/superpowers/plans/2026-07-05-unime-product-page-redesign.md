# Unime Product Page Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Unime Nails product detail page redesign on the Horizon-style product page while preserving Shopify product form, variants, price, media, cart, accelerated checkout, and Judge.me app-block compatibility.

**Architecture:** Keep the existing Horizon section/block architecture and add product-page scoped enhancements. Product page styling lives under `.unime-product-page`, `.unime-product-reviews`, and `.unime-complete-your-set`; app review widgets are supported through `@app` blocks instead of hardcoded Judge.me snippets or fake reviews.

**Tech Stack:** Shopify Liquid, Horizon theme blocks/sections, scoped CSS asset, existing product-form/variant-picker/media-gallery JavaScript, Shopify app blocks for Judge.me.

---

## File Structure

- Modify `sections/product-information.liquid`: load scoped CSS, expose Unime product page settings, preserve structured data and sticky add-to-cart.
- Modify `snippets/product-information-content.liquid`: add `.unime-product-page` class and header-safe top offset variables to the main product section.
- Modify `blocks/_product-details.liquid`: add editable badge/rating mount area before merchant-managed product detail blocks.
- Modify `snippets/variant-main-picker.liquid`: add product-page scoped classes and optional size guide link beside size option labels.
- Modify `blocks/buy-buttons.liquid`: remove hardcoded `Preferred Paint Colour`, preserve Shopify product form, add scoped trust row after buy controls.
- Create `assets/unime-product-page.css`: all product page, reviews, and Complete Your Set styling.
- Create `sections/unime-product-reviews.liquid`: app-block-compatible review container for Judge.me Review Widget.
- Create `sections/unime-complete-your-set.liquid`: editable add-on products section.
- Modify `locales/en.default.json` only if new visible strings are translated through locale keys.

Do not edit `sections/header.liquid`, product card files, eight-card files, cart files, checkout files, customer account files, payment files, policy files, search files, or footer files during this implementation.

---

### Task 1: Baseline And App-Block Audit

**Files:**
- Inspect: `sections/product-information.liquid`
- Inspect: `blocks/_product-details.liquid`
- Inspect: `blocks/_accordion-row.liquid`
- Inspect: `sections/product-recommendations.liquid`
- Inspect: `sections/header.liquid`

- [ ] **Step 1: Confirm current branch and clean worktree**

Run:

```bash
git status --short --branch
git log -1 --oneline --decorate
```

Expected:

```text
## feature/product-page-redesign
HEAD is the latest docs/plan checkpoint on feature/product-page-redesign
```

If there are unexpected modified runtime files, stop and inspect them before editing.

- [ ] **Step 2: Confirm app-block support**

Run:

```bash
rg -n '@app|"type": "@app"|blocks' sections/product-information.liquid blocks/_product-details.liquid blocks/_accordion-row.liquid sections/product-recommendations.liquid
```

Expected findings:

```text
sections/product-information.liquid: "type": "@app"
blocks/_product-details.liquid: "type": "@app"
blocks/_accordion-row.liquid: "type": "@app"
sections/product-recommendations.liquid: "type": "@app"
```

- [ ] **Step 3: Confirm no local Judge.me snippets are present**

Run:

```bash
rg -n "judge|judgeme|jdgm|Review Widget|Product Rating" sections snippets blocks assets
```

Expected: no local `jdgm` snippet dependency. If a current Judge.me snippet is found, document its exact path before choosing whether to use it.

- [ ] **Step 4: Commit checkpoint only if files changed**

No commit is needed for a pure audit. If notes are added to a docs file, commit:

```bash
git add docs/superpowers/plans/2026-07-05-unime-product-page-redesign.md
git commit -m "docs: record product page implementation audit"
```

---

### Task 2: Add Product Page Shell And Scoped CSS Loading

**Files:**
- Modify: `sections/product-information.liquid`
- Modify: `snippets/product-information-content.liquid`
- Create: `assets/unime-product-page.css`

- [ ] **Step 1: Load the scoped CSS asset**

In `sections/product-information.liquid`, directly after the existing product custom fields stylesheet line, add:

```liquid
{{ "unime-product-page.css" | asset_url | stylesheet_tag }}
```

Keep the existing structured data script unchanged.

- [ ] **Step 2: Add product-page settings**

In the `settings` array of `sections/product-information.liquid`, add these settings after `enable_sticky_add_to_cart` and before `color_scheme`:

```json
{
  "type": "header",
  "content": "Unime product page"
},
{
  "type": "text",
  "id": "unime_badge_text",
  "label": "Product badge fallback",
  "default": "New arrival"
},
{
  "type": "page",
  "id": "unime_size_guide_page",
  "label": "Size guide page"
},
{
  "type": "text",
  "id": "unime_size_guide_label",
  "label": "Size guide link label",
  "default": "Size guide"
},
{
  "type": "range",
  "id": "unime_header_safe_offset",
  "label": "Header safe spacing",
  "min": 0,
  "max": 180,
  "step": 4,
  "unit": "px",
  "default": 56
},
{
  "type": "checkbox",
  "id": "unime_show_benefit_row",
  "label": "Show benefit row below buy buttons",
  "default": true
},
{
  "type": "text",
  "id": "unime_benefit_1",
  "label": "Benefit 1",
  "default": "Handmade with love"
},
{
  "type": "text",
  "id": "unime_benefit_2",
  "label": "Benefit 2",
  "default": "Reusable and durable"
},
{
  "type": "text",
  "id": "unime_benefit_3",
  "label": "Benefit 3",
  "default": "Salon quality at home"
},
{
  "type": "text",
  "id": "unime_benefit_4",
  "label": "Benefit 4",
  "default": "Secure payment"
}
```

- [ ] **Step 3: Add the `.unime-product-page` class and safe offset**

In `snippets/product-information-content.liquid`, update the product information wrapper from:

```liquid
class="product-information section section--{{ content_width }} spacing-style color-{{ settings.color_scheme }} relative"
style="{% render 'spacing-style', settings: settings %} --gap: {{ settings.gap }}px;"
```

to:

```liquid
class="unime-product-page product-information section section--{{ content_width }} spacing-style color-{{ settings.color_scheme }} relative"
style="{% render 'spacing-style', settings: settings %} --gap: {{ settings.gap }}px; --unime-header-safe-offset: {{ settings.unime_header_safe_offset | default: 56 }}px;"
```

- [ ] **Step 4: Create the scoped CSS asset skeleton**

Create `assets/unime-product-page.css`:

```css
.unime-product-page {
  --unime-ivory: #fbf5ed;
  --unime-cream: #f3e5d6;
  --unime-beige: #e4cdbc;
  --unime-rose: #b86f7d;
  --unime-burgundy: #872548;
  --unime-burgundy-dark: #4c1728;
  --unime-text: #2f2523;
  --unime-muted: #76615d;
  --unime-line: rgba(135, 37, 72, 0.22);
  --unime-radius: 8px;
  background: var(--unime-ivory);
  color: var(--unime-text);
  padding-top: calc(var(--header-group-height, var(--header-height, 60px)) + var(--unime-header-safe-offset, 56px));
}

.unime-product-page * {
  letter-spacing: 0;
}

@media screen and (max-width: 749px) {
  .unime-product-page {
    padding-top: calc(var(--header-group-height, var(--header-height, 60px)) + 24px);
  }
}
```

- [ ] **Step 5: Validate the section schema and CSS load**

Run:

```bash
node /Users/weipeisen/.codex/plugins/cache/openai-curated-remote/shopify/2.0.0/skills/shopify-liquid/scripts/validate.mjs --theme-path /Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-product-page-redesign --files sections/product-information.liquid,snippets/product-information-content.liquid,assets/unime-product-page.css --model gpt-5 --client-name codex --client-version 1 --artifact-id unime-product-page-redesign --revision 1
```

Expected: validation passes. If it fails on schema JSON, fix the exact JSON syntax error before continuing.

- [ ] **Step 6: Commit product page shell**

```bash
git add sections/product-information.liquid snippets/product-information-content.liquid assets/unime-product-page.css
git commit -m "feat: add scoped product page shell"
```

---

### Task 3: Add Badge, Size Guide Link, And Editorial Option Styling Hooks

**Files:**
- Modify: `blocks/_product-details.liquid`
- Modify: `snippets/variant-main-picker.liquid`
- Modify: `assets/unime-product-page.css`

- [ ] **Step 1: Add editable badge above detail blocks**

In `blocks/_product-details.liquid`, inside `{% capture children %}` and before `<div class="view-product-title">`, add:

```liquid
{% liquid
  assign unime_badge = section.settings.unime_badge_text
  if closest.product.metafields.custom.product_badge != blank
    assign unime_badge = closest.product.metafields.custom.product_badge.value | default: closest.product.metafields.custom.product_badge
  endif
%}

<div class="unime-product-page__prelude">
  {% if unime_badge != blank %}
    <span class="unime-product-page__badge">{{ unime_badge | escape }}</span>
  {% endif %}
</div>
```

Keep the existing lower `{% content_for 'blocks' %}` exactly once. Do not add a second block render inside the badge prelude.

Judge.me Product Rating should be added in the Shopify theme editor as the first app block inside the product details block list, directly below this badge. The code must not hardcode a Judge.me snippet name.

- [ ] **Step 2: Add size guide link beside size option labels**

In `snippets/variant-main-picker.liquid`, inside the `<legend>` for button/swatch options, replace:

```liquid
{{ product_option.name | escape -}}
{%- if variant_style == 'swatch' -%}
  <span class="variant-option__swatch-value">{{ product_option.selected_value }}</span>
{%- endif %}
```

with:

```liquid
{% assign option_name_handle = product_option.name | handleize %}
<span class="variant-option__name">{{ product_option.name | escape }}</span>
{% if option_name_handle contains 'size' and section.settings.unime_size_guide_page != blank %}
  <a class="unime-product-page__size-guide" href="{{ section.settings.unime_size_guide_page.url }}">
    {{ section.settings.unime_size_guide_label | default: 'Size guide' | escape }}
  </a>
{% endif %}
{%- if variant_style == 'swatch' -%}
  <span class="variant-option__swatch-value">{{ product_option.selected_value }}</span>
{%- endif %}
```

Use the same pattern for dropdown option labels if dropdown mode is active.

- [ ] **Step 3: Add styling hooks to CSS**

Append to `assets/unime-product-page.css`:

```css
.unime-product-page .product-details > .group-block {
  color: var(--unime-text);
}

.unime-product-page__prelude {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.unime-product-page__badge {
  display: inline-flex;
  align-items: center;
  min-height: 30px;
  padding: 6px 16px;
  border: 1px solid var(--unime-line);
  border-radius: 999px;
  color: var(--unime-burgundy);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
}

.unime-product-page .variant-option {
  display: grid;
  grid-template-columns: minmax(78px, 0.28fr) 1fr;
  align-items: center;
  gap: 12px 20px;
  padding: 14px 0;
  border-top: 1px solid var(--unime-line);
}

.unime-product-page .variant-option legend {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0;
  color: var(--unime-burgundy);
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
}

.unime-product-page__size-guide {
  color: var(--unime-burgundy);
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: none;
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media screen and (max-width: 749px) {
  .unime-product-page .variant-option {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}
```

- [ ] **Step 4: Verify variant picker still renders selected variant JSON**

Run:

```bash
rg -n "selected_or_first_available_variant \\| json|data-variant-id|data-option-value-id" snippets/variant-main-picker.liquid
```

Expected: all three patterns are still present.

- [ ] **Step 5: Validate changed Liquid and CSS**

Run:

```bash
node /Users/weipeisen/.codex/plugins/cache/openai-curated-remote/shopify/2.0.0/skills/shopify-liquid/scripts/validate.mjs --theme-path /Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-product-page-redesign --files blocks/_product-details.liquid,snippets/variant-main-picker.liquid,assets/unime-product-page.css --model gpt-5 --client-name codex --client-version 1 --artifact-id unime-product-page-redesign --revision 2
```

- [ ] **Step 6: Commit product summary hooks**

```bash
git add blocks/_product-details.liquid snippets/variant-main-picker.liquid assets/unime-product-page.css
git commit -m "feat: add product page summary and option hooks"
```

---

### Task 4: Preserve Product Form And Remove Hardcoded Paint Field

**Files:**
- Modify: `blocks/buy-buttons.liquid`
- Modify: `assets/unime-product-page.css`

- [ ] **Step 1: Remove the hardcoded required line item property**

In `blocks/buy-buttons.liquid`, delete only this block:

```liquid
<div class="product-custom-field">
  <label for="paint-colour">
    Preferred Paint Colour
  </label>

  <input
    type="text"
    id="paint-colour"
    name="properties[Preferred Paint Colour]"
    placeholder="Enter Resene colour name and code"
    required
  >
</div>
```

Do not remove the hidden variant id input, gift card recipient form, quantity block, add-to-cart block, accelerated checkout block, or local pickup code.

- [ ] **Step 2: Add benefit row after the product form**

In `blocks/buy-buttons.liquid`, after `{%- endform -%}` and before `</product-form-component>`, add:

```liquid
{% if section.settings.unime_show_benefit_row %}
  <div class="unime-product-page__benefits" aria-label="Product benefits">
    {% if section.settings.unime_benefit_1 != blank %}
      <span>{{ section.settings.unime_benefit_1 | escape }}</span>
    {% endif %}
    {% if section.settings.unime_benefit_2 != blank %}
      <span>{{ section.settings.unime_benefit_2 | escape }}</span>
    {% endif %}
    {% if section.settings.unime_benefit_3 != blank %}
      <span>{{ section.settings.unime_benefit_3 | escape }}</span>
    {% endif %}
    {% if section.settings.unime_benefit_4 != blank %}
      <span>{{ section.settings.unime_benefit_4 | escape }}</span>
    {% endif %}
  </div>
{% endif %}
```

- [ ] **Step 3: Style purchase controls and benefits**

Append to `assets/unime-product-page.css`:

```css
.unime-product-page .buy-buttons-block {
  display: block;
  width: 100%;
  border-top: 1px solid var(--unime-line);
  padding-top: 14px;
}

.unime-product-page .product-form-buttons {
  gap: 10px;
}

.unime-product-page .product-form-buttons button,
.unime-product-page .shopify-payment-button__button {
  border-radius: 6px;
  min-height: 52px;
}

.unime-product-page .add-to-cart-button {
  background: var(--unime-burgundy);
  border-color: var(--unime-burgundy);
  color: #fff;
}

.unime-product-page__benefits {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 16px;
  padding: 14px 0;
  border-top: 1px solid var(--unime-line);
  border-bottom: 1px solid var(--unime-line);
  color: var(--unime-muted);
  font-size: 0.72rem;
}

.unime-product-page__benefits span {
  min-width: 0;
}

@media screen and (max-width: 749px) {
  .unime-product-page__benefits {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

- [ ] **Step 4: Verify product form anchors are preserved**

Run:

```bash
rg -n "form 'product'|name=\"id\"|type: 'quantity'|type: 'add-to-cart'|accelerated-checkout|product-form-component" blocks/buy-buttons.liquid
```

Expected: every pattern is present.

- [ ] **Step 5: Validate and commit**

Run:

```bash
node /Users/weipeisen/.codex/plugins/cache/openai-curated-remote/shopify/2.0.0/skills/shopify-liquid/scripts/validate.mjs --theme-path /Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-product-page-redesign --files blocks/buy-buttons.liquid,assets/unime-product-page.css --model gpt-5 --client-name codex --client-version 1 --artifact-id unime-product-page-redesign --revision 3
git add blocks/buy-buttons.liquid assets/unime-product-page.css
git commit -m "fix: remove hardcoded product form property"
```

---

### Task 5: Refine Product Media, Details, Accordions, And Mobile Layout

**Files:**
- Modify: `assets/unime-product-page.css`

- [ ] **Step 1: Add product layout and media gallery styling**

Append:

```css
.unime-product-page .product-information__grid {
  row-gap: 28px;
}

.unime-product-page .product-information__media {
  align-self: start;
}

.unime-product-page media-gallery {
  gap: 14px;
}

.unime-product-page .product-media-container {
  overflow: hidden;
  border-radius: var(--unime-radius);
  background: linear-gradient(135deg, #f8efe4, #fffaf4);
}

.unime-product-page .slideshow-controls__thumbnail {
  border-radius: 7px;
  border-color: rgba(135, 37, 72, 0.26);
}

.unime-product-page .slideshow-controls__thumbnail[aria-current='true'] {
  border-color: var(--unime-burgundy);
  box-shadow: 0 0 0 1px var(--unime-burgundy);
}

@media screen and (min-width: 750px) {
  .unime-product-page .product-information__grid:not(.product-information--media-none).product-information--media-left {
    grid-template-columns: minmax(0, 1.08fr) minmax(360px, 0.92fr);
  }

  .unime-product-page .product-details.sticky-content--desktop {
    top: calc(var(--header-group-height, var(--header-height, 60px)) + 24px);
  }
}

@media screen and (max-width: 749px) {
  .unime-product-page .product-information__media,
  .unime-product-page .product-details {
    grid-column: 1 / -1;
  }
}
```

- [ ] **Step 2: Add editorial type and accordion styling**

Append:

```css
.unime-product-page product-price {
  color: var(--unime-burgundy);
  font-weight: 700;
}

.unime-product-page .accordion {
  border-top: 1px solid var(--unime-line);
}

.unime-product-page .accordion .details__header {
  color: var(--unime-burgundy);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
}

.unime-product-page .details-content {
  color: var(--unime-muted);
  line-height: 1.65;
}
```

- [ ] **Step 3: Run CSS selector scope check**

Run:

```bash
rg -n "^(button|input|img|h1|h2|h3|\\.price|\\.product-card)\\b" assets/unime-product-page.css
```

Expected: no matches. All broad selectors must be scoped under `.unime-product-page`, `.unime-product-reviews`, or `.unime-complete-your-set`.

- [ ] **Step 4: Validate and commit**

Run:

```bash
node /Users/weipeisen/.codex/plugins/cache/openai-curated-remote/shopify/2.0.0/skills/shopify-liquid/scripts/validate.mjs --theme-path /Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-product-page-redesign --files assets/unime-product-page.css --model gpt-5 --client-name codex --client-version 1 --artifact-id unime-product-page-redesign --revision 4
git add assets/unime-product-page.css
git commit -m "style: refine Unime product page layout"
```

---

### Task 6: Add Judge.me-Compatible Reviews Section

**Files:**
- Create: `sections/unime-product-reviews.liquid`
- Modify: `assets/unime-product-page.css`

- [ ] **Step 1: Create app-block review container**

Create `sections/unime-product-reviews.liquid`:

```liquid
<section class="unime-product-reviews color-{{ section.settings.color_scheme }}" {{ section.shopify_attributes }}>
  <div class="unime-product-reviews__inner">
    {% if section.settings.heading != blank %}
      <div class="unime-product-reviews__header">
        <p class="unime-product-reviews__eyebrow">{{ section.settings.eyebrow | escape }}</p>
        <h2>{{ section.settings.heading | escape }}</h2>
        {% if section.settings.text != blank %}
          <div class="unime-product-reviews__text rte">{{ section.settings.text }}</div>
        {% endif %}
      </div>
    {% endif %}

    <div class="unime-product-reviews__widget">
      {% content_for 'blocks' %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Unime product reviews",
  "settings": [
    {
      "type": "text",
      "id": "eyebrow",
      "label": "Eyebrow",
      "default": "Reviews"
    },
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "Loved by Unime customers"
    },
    {
      "type": "richtext",
      "id": "text",
      "label": "Text",
      "default": ""
    },
    {
      "type": "color_scheme",
      "id": "color_scheme",
      "label": "Color scheme",
      "default": "scheme-1"
    }
  ],
  "blocks": [
    {
      "type": "@app"
    }
  ],
  "presets": [
    {
      "name": "Unime product reviews"
    }
  ]
}
{% endschema %}
```

- [ ] **Step 2: Add reviews section styling**

Append:

```css
.unime-product-reviews {
  background: #fbf5ed;
  color: #2f2523;
  padding: clamp(36px, 6vw, 72px) var(--page-margin);
}

.unime-product-reviews__inner {
  max-width: var(--page-width);
  margin: 0 auto;
}

.unime-product-reviews__header {
  max-width: 720px;
  margin: 0 auto 28px;
  text-align: center;
}

.unime-product-reviews__eyebrow {
  color: #872548;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

.unime-product-reviews__header h2 {
  color: #872548;
  margin: 0;
}

.unime-product-reviews__widget {
  border-top: 1px solid rgba(135, 37, 72, 0.18);
  padding-top: 24px;
}
```

- [ ] **Step 3: Validate app-block schema**

Run:

```bash
node /Users/weipeisen/.codex/plugins/cache/openai-curated-remote/shopify/2.0.0/skills/shopify-liquid/scripts/validate.mjs --theme-path /Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-product-page-redesign --files sections/unime-product-reviews.liquid,assets/unime-product-page.css --model gpt-5 --client-name codex --client-version 1 --artifact-id unime-product-page-redesign --revision 5
```

- [ ] **Step 4: Commit reviews section**

```bash
git add sections/unime-product-reviews.liquid assets/unime-product-page.css
git commit -m "feat: add Judge.me compatible reviews section"
```

---

### Task 7: Add Complete Your Set Section

**Files:**
- Create: `sections/unime-complete-your-set.liquid`
- Modify: `assets/unime-product-page.css`

- [ ] **Step 1: Create curated add-on section**

Create `sections/unime-complete-your-set.liquid` with product list and collection fallback:

```liquid
{% liquid
  assign products_to_show = section.settings.products
  if products_to_show == blank and section.settings.collection != blank
    assign products_to_show = section.settings.collection.products
  endif
%}

<section class="unime-complete-your-set color-{{ section.settings.color_scheme }}" {{ section.shopify_attributes }}>
  <div class="unime-complete-your-set__inner">
    <div class="unime-complete-your-set__header">
      {% if section.settings.eyebrow != blank %}
        <p class="unime-complete-your-set__eyebrow">{{ section.settings.eyebrow | escape }}</p>
      {% endif %}
      {% if section.settings.heading != blank %}
        <h2>{{ section.settings.heading | escape }}</h2>
      {% endif %}
      {% if section.settings.text != blank %}
        <div class="unime-complete-your-set__text rte">{{ section.settings.text }}</div>
      {% endif %}
    </div>

    <div class="unime-complete-your-set__grid">
      {% if section.settings.image != blank %}
        {% assign feature_image_alt = section.settings.image.alt | default: section.settings.heading | escape %}
        <div class="unime-complete-your-set__feature">
          {{ section.settings.image | image_url: width: 760 | image_tag: loading: 'lazy', alt: feature_image_alt }}
        </div>
      {% endif %}

      <div class="unime-complete-your-set__products">
        {% for product in products_to_show limit: section.settings.product_limit %}
          {% assign variant = product.selected_or_first_available_variant %}
          <article class="unime-complete-your-set__card">
            <a class="unime-complete-your-set__media" href="{{ product.url }}">
              {% if product.featured_image %}
                {% assign product_image_alt = product.featured_image.alt | default: product.title | escape %}
                {{ product.featured_image | image_url: width: 320 | image_tag: loading: 'lazy', alt: product_image_alt }}
              {% endif %}
            </a>
            <div class="unime-complete-your-set__card-copy">
              <a class="unime-complete-your-set__title" href="{{ product.url }}">{{ product.title | escape }}</a>
              <div class="unime-complete-your-set__price">
                {% render 'price', product_resource: product, show_sale_price_first: true %}
              </div>
              {% if section.settings.enable_quick_add and variant.available %}
                {% form 'product', product, class: 'unime-complete-your-set__form' %}
                  <input type="hidden" name="id" value="{{ variant.id }}">
                  <button type="submit" class="unime-complete-your-set__add" aria-label="{{ 'actions.add_to_cart' | t }} {{ product.title | escape }}">
                    +
                  </button>
                {% endform %}
              {% else %}
                <a class="unime-complete-your-set__add" href="{{ product.url }}" aria-label="{{ product.title | escape }}">+</a>
              {% endif %}
            </div>
          </article>
        {% endfor %}
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Unime complete your set",
  "settings": [
    {
      "type": "text",
      "id": "eyebrow",
      "label": "Eyebrow",
      "default": "Complete your set"
    },
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "Complete Your Set"
    },
    {
      "type": "richtext",
      "id": "text",
      "label": "Text",
      "default": "<p>Add the finishing essentials for a salon-quality press-on manicure at home.</p>"
    },
    {
      "type": "image_picker",
      "id": "image",
      "label": "Feature image"
    },
    {
      "type": "product_list",
      "id": "products",
      "label": "Selected products",
      "limit": 6
    },
    {
      "type": "collection",
      "id": "collection",
      "label": "Fallback collection"
    },
    {
      "type": "range",
      "id": "product_limit",
      "label": "Product limit",
      "min": 1,
      "max": 6,
      "step": 1,
      "default": 3
    },
    {
      "type": "checkbox",
      "id": "enable_quick_add",
      "label": "Enable quick add",
      "default": true
    },
    {
      "type": "color_scheme",
      "id": "color_scheme",
      "label": "Color scheme",
      "default": "scheme-1"
    }
  ],
  "presets": [
    {
      "name": "Unime complete your set"
    }
  ]
}
{% endschema %}
```

- [ ] **Step 2: Add Complete Your Set styling**

Append:

```css
.unime-complete-your-set {
  background: #fbf5ed;
  color: #2f2523;
  padding: clamp(36px, 7vw, 80px) var(--page-margin);
}

.unime-complete-your-set__inner {
  max-width: var(--page-width);
  margin: 0 auto;
}

.unime-complete-your-set__header {
  text-align: center;
  margin-bottom: 28px;
}

.unime-complete-your-set__eyebrow,
.unime-complete-your-set__header h2 {
  color: #872548;
}

.unime-complete-your-set__grid {
  display: grid;
  grid-template-columns: minmax(220px, 0.6fr) 1fr;
  gap: 28px;
  align-items: stretch;
}

.unime-complete-your-set__feature,
.unime-complete-your-set__card {
  overflow: hidden;
  border: 1px solid rgba(135, 37, 72, 0.22);
  border-radius: 8px;
  background: rgba(255, 250, 244, 0.8);
}

.unime-complete-your-set__feature img,
.unime-complete-your-set__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.unime-complete-your-set__products {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.unime-complete-your-set__card {
  display: grid;
  grid-template-columns: 116px 1fr;
  min-height: 128px;
}

.unime-complete-your-set__card-copy {
  display: grid;
  align-content: center;
  gap: 8px;
  padding: 16px;
  position: relative;
}

.unime-complete-your-set__title {
  color: #872548;
  text-decoration: none;
}

.unime-complete-your-set__add {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid rgba(135, 37, 72, 0.32);
  border-radius: 6px;
  background: transparent;
  color: #872548;
  text-decoration: none;
  cursor: pointer;
}

@media screen and (max-width: 989px) {
  .unime-complete-your-set__grid {
    grid-template-columns: 1fr;
  }

  .unime-complete-your-set__products {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Validate and commit**

Run:

```bash
node /Users/weipeisen/.codex/plugins/cache/openai-curated-remote/shopify/2.0.0/skills/shopify-liquid/scripts/validate.mjs --theme-path /Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-product-page-redesign --files sections/unime-complete-your-set.liquid,assets/unime-product-page.css --model gpt-5 --client-name codex --client-version 1 --artifact-id unime-product-page-redesign --revision 6
git add sections/unime-complete-your-set.liquid assets/unime-product-page.css
git commit -m "feat: add complete your set section"
```

---

### Task 8: Final Validation And Manual Theme Editor Notes

**Files:**
- Inspect: all changed files
- Optional docs update: `docs/superpowers/plans/2026-07-05-unime-product-page-redesign.md`

- [ ] **Step 1: Check changed files**

Run:

```bash
git status --short --branch
git diff --name-only backup/product-page-redesign-pre-impl-20260705..HEAD
```

Expected changed runtime files are limited to:

```text
assets/unime-product-page.css
blocks/_product-details.liquid
blocks/buy-buttons.liquid
sections/product-information.liquid
sections/unime-complete-your-set.liquid
sections/unime-product-reviews.liquid
snippets/product-information-content.liquid
snippets/variant-main-picker.liquid
```

The already-existing spec/plan docs may also appear.

- [ ] **Step 2: Validate all changed theme files**

Run:

```bash
node /Users/weipeisen/.codex/plugins/cache/openai-curated-remote/shopify/2.0.0/skills/shopify-liquid/scripts/validate.mjs --theme-path /Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-product-page-redesign --files sections/product-information.liquid,snippets/product-information-content.liquid,blocks/_product-details.liquid,snippets/variant-main-picker.liquid,blocks/buy-buttons.liquid,sections/unime-product-reviews.liquid,sections/unime-complete-your-set.liquid,assets/unime-product-page.css --model gpt-5 --client-name codex --client-version 1 --artifact-id unime-product-page-redesign --revision 7
```

Expected: validation passes.

- [ ] **Step 3: Run lightweight safety checks**

Run:

```bash
rg -n "Preferred Paint Colour|fake review|jdgm|judge" blocks sections snippets assets
rg -n "shopify theme push|theme publish|git push" blocks sections snippets assets layout config templates
git diff --check
```

Expected:

- `Preferred Paint Colour` is absent from `blocks/buy-buttons.liquid`.
- No fake review text is introduced.
- No push/publish command is introduced in runtime theme files.
- `git diff --check` reports no whitespace errors.

- [ ] **Step 4: Manual storefront checks**

Run the local theme server only if the user approves using Shopify CLI:

```bash
npm run dev
```

Manual checks:

- Desktop product page: header does not overlap media, title, price, or options.
- Mobile 375px, 390px, 430px: media renders first, details follow, buttons are tappable.
- Variant switching updates price, media, and hidden variant id.
- Add-to-cart works.
- Sold-out or unavailable variants disable the correct button state.
- Accelerated checkout remains visible when eligible.
- Complete Your Set renders selected products or collection fallback.
- Reviews page area renders cleanly without Judge.me app blocks.

- [ ] **Step 5: Document manual Judge.me steps in final report**

Final report must include:

```text
Judge.me Product Rating:
Add the Judge.me Product Rating app block inside the product details block area near title/price.

Judge.me Review Widget:
Add the Judge.me Review Widget app block inside the Unime product reviews section, or inside the REVIEWS accordion row if the theme editor allows app blocks there.

No fake reviews, review counts, reviewer names, or rating data were hardcoded.
```

- [ ] **Step 6: Final commit if validation notes changed**

If any docs or small fixes were made:

```bash
git add <changed-files>
git commit -m "docs: add product page validation notes"
```
