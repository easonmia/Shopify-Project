# Unime Cart Drawer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Subagent execution is disabled for this task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, accessible Unime Nails cart drawer on the existing Horizon cart architecture with a three-state reward threshold and merchant-configurable recommended products.

**Architecture:** Keep Horizon's dialog, `cart-items-component`, native cart requests, and native quick-add. Add two focused Liquid snippets, drawer-scoped CSS, a persistent threshold transition controller, and a drawer-only component morph with the native full-section fallback; guard shared cart output with `drawer_context`.

**Tech Stack:** Shopify Liquid, Horizon theme components, semantic HTML, scoped CSS, native ES modules, Node test runner, Shopify theme validator.

## Global Constraints

- Work only in `/Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-cart-drawer`.
- Keep `feature/cart-drawer` based on `0991ea505a93b8ae5a5400b09caf7ba7fc0c0842`.
- Do not create a duplicate cart drawer or duplicate AJAX, discount, quantity, removal, or quick-add logic.
- Do not change Cart Page output except for inert conditional code whose default path is identical.
- Do not modify unrelated header navigation, footer, product-card, collection, or product-page code.
- Do not commit, push, open or merge a pull request, or publish a Shopify theme.
- Preview only on a new isolated unpublished Development Theme.
- Use real Shopify product data and theme icon assets; do not generate fake product media.

---

### Task 1: Establish The Cart Drawer Contract

**Files:**
- Create: `tests/unime-cart-drawer.test.mjs`

**Interfaces:**
- Consumes: existing `snippets/header-actions.liquid`, `snippets/cart-products.liquid`, `snippets/cart-summary.liquid`, `assets/cart-drawer.js`, `config/settings_schema.json`, and English locale files.
- Produces: structural and behavioral contract assertions used by all later tasks.

- [ ] **Step 1: Write failing structural tests**

Create Node tests that read the planned files and assert:

```js
assert.match(headerActions, /unime-cart-drawer/);
assert.match(headerActions, /render 'unime-cart-threshold'/);
assert.match(headerActions, /render 'unime-cart-recommendations'/);
assert.match(threshold, /role="progressbar"/);
assert.match(threshold, /aria-valuemin="0"/);
assert.match(recommendations, /render 'quick-add'/);
assert.match(settingsSchema, /"name": "Cart reward progress"/);
assert.match(settingsSchema, /"name": "Cart drawer recommendations"/);
```

Also assert the exact setting IDs, `drawer_context` guards, false-to-true animation hook, reduced-motion CSS, `{{ amount }}` replacement, selected-products/collection fallback, in-cart filtering, subtotal/shipping rows, and required locale keys.

- [ ] **Step 2: Verify RED**

Run:

```bash
node --test tests/unime-cart-drawer.test.mjs
```

Expected: FAIL because the Unime snippets, settings, classes, and state controller do not exist.

- [ ] **Step 3: Record the checkpoint**

Run:

```bash
git status --short
```

Expected: only the approved spec, plan, and failing test are new.

### Task 2: Implement Reward Threshold Rendering And Persistent Transition State

**Files:**
- Create: `snippets/unime-cart-threshold.liquid`
- Modify: `assets/cart-drawer.js`
- Create: `assets/unime-cart-drawer.css`
- Test: `tests/unime-cart-drawer.test.mjs`

**Interfaces:**
- Consumes: `cart.total_price`, `settings.unime_cart_reward_*`, Shopify money filters, and the existing cart drawer module.
- Produces: `<unime-cart-threshold data-threshold-key data-reached>` with an accessible progressbar and the temporary `is-unlocking` class.

- [ ] **Step 1: Add threshold Liquid**

Implement integer subunit calculation:

```liquid
assign threshold_subunits = settings.unime_cart_reward_threshold | times: 100
assign remaining = threshold_subunits | minus: cart.total_price | at_least: 0
assign percentage = cart.total_price | times: 100 | divided_by: threshold_subunits | round | at_most: 100 | at_least: 0
```

Guard a zero threshold before division, format money with the existing cart currency-code setting, replace `{{ amount }}` in the below-threshold copy, and output empty, below, and reached markup.

- [ ] **Step 2: Add one-time transition control**

Extend the existing module with module-level reached-state storage:

```js
const thresholdStates = new Map();

class UnimeCartThreshold extends HTMLElement {
  static observedAttributes = ['data-reached'];
  connectedCallback() { this.sync(false); }
  attributeChangedCallback(name, oldValue) {
    if (name === 'data-reached' && oldValue !== null) this.sync(true);
  }
}
```

`sync` compares the prior state by `data-threshold-key`, adds `is-unlocking` for false-to-true transitions, and adds `is-glow-exiting` for 1200ms on true-to-false transitions. The reached state keeps a gentle glow active until the threshold is lost. Reduced-motion users receive a static glow.

- [ ] **Step 3: Add scoped threshold and drawer CSS**

Define all new rules under `.unime-cart-drawer`, `.unime-cart-threshold`, or `.unime-cart-recommendations`. Match the reference dimensions, use CSS variables populated by Liquid, and include:

```css
@media (prefers-reduced-motion: reduce) {
  .unime-cart-threshold,
  .unime-cart-threshold__fill,
  .unime-cart-threshold__sweep {
    animation: none;
    transition: none;
  }
}
```

- [ ] **Step 4: Verify GREEN for threshold tests**

Run:

```bash
node --test tests/unime-cart-drawer.test.mjs
node --input-type=module --check < assets/cart-drawer.js
```

Expected: threshold and JavaScript assertions pass; later integration assertions may remain red.

### Task 3: Integrate Drawer Layout, Items, Simplified Summary, And Actions

**Files:**
- Modify: `snippets/header-actions.liquid`
- Modify: `snippets/cart-products.liquid`
- Modify: `snippets/cart-summary.liquid`
- Test: `tests/unime-cart-drawer.test.mjs`

**Interfaces:**
- Consumes: threshold snippet, existing cart items component, and existing dialog close action.
- Produces: a single-scroll drawer with a compact close row, drawer-only item option labels, estimated total, checkout, and continue-shopping action.

- [ ] **Step 1: Restructure only the existing drawer**

Add `unime-cart-drawer` to the existing component and load the new stylesheet. Keep the heading visually hidden for dialog semantics, render the close control, then render threshold, items, summary, and recommendations in the existing `cart-items-component`. Do not add another dialog or cart component.

- [ ] **Step 2: Add drawer-only item detail labels**

Use the existing parameter:

```liquid
{% if drawer_context == 'drawer' %}
  <dt class="cart-items__variant-label">{{ option.name }}:</dt>
{% else %}
  <dt class="visually-hidden">{{ option.name }}:</dt>
{% endif %}
```

Add drawer-only row classes while leaving the default cart-page branch unchanged.

- [ ] **Step 3: Simplify the drawer-only summary**

Document the optional `drawer_context` parameter. Omit discount controls, applied-discount rows, subtotal, and shipping only when the parameter equals `drawer`, while preserving cart-page output. Pass the parameter from `header-actions.liquid`.

Add a secondary `type="button"` action using the existing `cart-drawer-component/close` event binding.

- [ ] **Step 4: Verify GREEN for integration tests**

Run:

```bash
node --test tests/unime-cart-drawer.test.mjs
```

Expected: layout, drawer isolation, simplified summary, and action assertions pass.

### Task 3A: Improve Drawer Quantity Response

**Files:**
- Modify: `assets/component-cart-items.js`
- Modify: `snippets/header-actions.liquid`
- Test: `tests/unime-cart-drawer.test.mjs`

- [x] Use a 120ms drawer-only quantity debounce while keeping the native 300ms default elsewhere.
- [x] Keep the native cart request and cart-update event.
- [x] Morph only the drawer `cart-items-component` when present.
- [x] Retain `morphSection` as the safe fallback.

### Task 4: Implement Merchant-Configured Recommendations And Settings

**Files:**
- Create: `snippets/unime-cart-recommendations.liquid`
- Modify: `config/settings_schema.json`
- Modify: `locales/en.default.json`
- Modify: `locales/en.default.schema.json`
- Test: `tests/unime-cart-drawer.test.mjs`

**Interfaces:**
- Consumes: `settings.unime_cart_recommendation_products`, fallback collection, `cart.items`, native `quick-add`, and English translation keys.
- Produces: filtered recommendation cards and all required Theme Editor controls.

- [ ] **Step 1: Implement product source and filtering**

Select products with:

```liquid
assign recommendation_products = settings.unime_cart_recommendation_products
if recommendation_products == blank and settings.unime_cart_recommendation_collection != blank
  assign recommendation_products = settings.unime_cart_recommendation_collection.products
endif
```

For each product, compare its ID with each cart item's product ID when hiding in-cart products. Stop after the configured maximum. Render real media, link, optional price, and native quick add.

- [ ] **Step 2: Add Theme Editor groups**

Add top-level groups named exactly `Cart reward progress` and `Cart drawer recommendations`. Implement every `unime_cart_reward_*` and `unime_cart_recommendations_*` ID enumerated in the approved design, plus `unime_cart_recommendation_products` and `unime_cart_recommendation_collection`. Use valid `visible_if` expressions, Unime defaults, and product-list plus collection resource settings.

- [ ] **Step 3: Add English storefront and schema translations**

Add concise keys for Your Cart, Shipping, Calculated at checkout, recommendation labels, threshold labels, progress accessibility, and every translatable schema label used by the new groups.

- [ ] **Step 4: Verify GREEN**

Run:

```bash
node --test tests/unime-cart-drawer.test.mjs
node -e "JSON.parse(require('fs').readFileSync('config/settings_schema.json','utf8')); JSON.parse(require('fs').readFileSync('locales/en.default.schema.json','utf8'))"
```

Expected: all cart drawer tests pass and edited strict JSON files parse.

### Task 5: Validate And Visually QA The Isolated Development Theme

**Files:**
- Create or update: `design-qa.md`
- Create: `outputs/cart-drawer-desktop.png`
- Create: `outputs/cart-drawer-mobile.png`
- Validate: every edited or created production file.

**Interfaces:**
- Consumes: completed implementation and supplied reference images.
- Produces: automated verification output, isolated Development Theme screenshots, and a passing design QA report.

- [ ] **Step 1: Run local validation**

Run:

```bash
node --test tests/unime-cart-drawer.test.mjs
node --input-type=module --check < assets/cart-drawer.js
git diff --check
```

Then run the Shopify validator against the exact changed Liquid, asset, config, and locale files. Expected: no new validation errors in changed files.

- [ ] **Step 2: Create an isolated unpublished Development Theme**

Use the shared installed Shopify CLI from the main checkout, create a new Development Theme for this worktree, and record its Theme ID. Never reuse another worktree's Theme ID and never publish it.

- [ ] **Step 3: Exercise real interactions**

Verify empty, below, exact, above, and drop-below threshold states; add, remove, and quantity changes; real discount disclosure; simple quick add; variant-selection quick add; cart count/totals refresh; keyboard close/ESC/focus return; reduced motion; long cart scrolling; and mobile recommendation scrolling.

- [ ] **Step 4: Capture reference-matched screenshots**

Capture desktop and mobile drawer-open states at viewports matching the references as closely as practical. Save them to `outputs/cart-drawer-desktop.png` and `outputs/cart-drawer-mobile.png`.

- [ ] **Step 5: Run design QA**

Compare each captured state with its supplied reference at the same viewport and drawer state. Record visible spacing, sizing, typography, border, radius, crop, overflow, and interaction findings in `design-qa.md`. Fix all P0–P2 findings and repeat until it contains `final result: passed`.

- [ ] **Step 6: Final scope audit**

Run:

```bash
git status --short
git diff --stat
git diff -- snippets/header-actions.liquid snippets/cart-products.liquid snippets/cart-summary.liquid assets/cart-drawer.js assets/unime-cart-drawer.css snippets/unime-cart-threshold.liquid snippets/unime-cart-recommendations.liquid config/settings_schema.json locales/en.default.json locales/en.default.schema.json tests/unime-cart-drawer.test.mjs
```

Expected: only approved Cart Drawer implementation, tests, docs, QA report, and screenshots; no commit, push, PR, or publish.
