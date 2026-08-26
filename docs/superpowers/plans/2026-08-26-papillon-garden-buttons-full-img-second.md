# Papillon Garden Buttons Full Img Second Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an independent responsive Shopify section that reproduces the approved Papillon Garden desktop and mobile artwork with configurable image layers and a real animated CTA.

**Architecture:** A new Liquid section owns settings, responsive image markup, semantic copy, and the CTA. One scoped CSS asset owns reference-ratio composition, raster-button cropping, the two-layer polygon outline, responsive coordinates, hover/focus animation, and reduced motion. A zero-dependency Node structural suite locks the contract before production files are created.

**Tech Stack:** Shopify Liquid, section schema JSON, `image_url`/`image_tag`, semantic HTML, scoped CSS, Node `node:test`.

**Spec:** `docs/superpowers/specs/2026-08-26-papillon-garden-buttons-full-img-second-design.md`

## Global Constraints

- Work only in this linked worktree on `feature/buttons-full-img-second`.
- Keep `sections/section-buttons-full-img.liquid`, `src/scss/entry/section-buttons-full-img.scss`, and `assets/section-buttons-full-img.autostyle.css` byte-for-byte unchanged.
- Do not install dependencies or add third-party CSS/JavaScript.
- Do not modify Cart Drawer, Rewards, Product Page, Promo Popup, Theme Settings, products, collections, inventory, customer/payment/privacy data, `.env`, or secrets.
- Do not open Shopify Theme Dev Preview, upload/sync/publish, push GitHub, create/modify a PR, or merge without separate authorization.
- CTA motion is CSS-only and must respect `prefers-reduced-motion: reduce`.
- Desktop and mobile use distinct image settings and layout rules.
- Use targeted `git add <paths>`; never `git add .` or `git add -A`.
- Search Shopify documentation before Liquid implementation and validate Liquid before completion.

## File Map

- Create `tests/unime-papillon-garden.test.mjs`: isolation, schema, images, accessibility, CTA, motion, and library parity.
- Create `sections/unime-papillon-garden.liquid`: merchant settings, image layers, semantic copy, CTA.
- Create `assets/unime-papillon-garden.css`: scoped composition and interaction.
- Create `shopify-section-library/sections/unime-papillon-garden/source/sections/unime-papillon-garden.liquid`.
- Create `shopify-section-library/sections/unime-papillon-garden/source/assets/unime-papillon-garden.css`.
- Create `README.md`, `dependencies.md`, `usage.md`, `notes.md`, and `previews/.gitkeep` in that library folder.
- Modify `shopify-section-library/section-index.md`.

---

### Task 1: Lock the independent section contract

**Files:**
- Create: `tests/unime-papillon-garden.test.mjs`
- Read only: the three protected original Buttons Full Img files.

**Interfaces:**
- Consumes: approved setting names and reference coordinates.
- Produces: a failing test contract for Tasks 2–4.

- [ ] **Step 1: Record protected hashes**

Run:

```bash
shasum -a 256 \
  sections/section-buttons-full-img.liquid \
  src/scss/entry/section-buttons-full-img.scss \
  assets/section-buttons-full-img.autostyle.css
```

Expected: three hashes saved in execution notes for Task 5 comparison.

- [ ] **Step 2: Search official Shopify documentation**

```bash
OPT_OUT_INSTRUMENTATION=true node /Users/weipeisen/.codex/skills/shopify-liquid/scripts/search_docs.mjs \
  "section image_picker responsive picture image_url image_tag schema" \
  --model gpt-5 --client-name codex --client-version desktop
```

Expected: relevant Shopify docs. If network is blocked, request approval; do not guess.

- [ ] **Step 3: Write the failing test helper and isolation test**

```js
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const read = async (path) => {
  try {
    return await readFile(new URL(`../${path}`, import.meta.url), 'utf8');
  } catch (error) {
    if (error?.code === 'ENOENT') return '';
    throw error;
  }
};

test('Papillon Garden is independent from Buttons Full Img', async () => {
  const source = await read('sections/unime-papillon-garden.liquid');
  const css = await read('assets/unime-papillon-garden.css');
  const original = await read('sections/section-buttons-full-img.liquid');

  assert.match(source, /unime-papillon-garden\.css/);
  assert.match(source, /class="unime-papillon-garden/);
  assert.match(css, /\.unime-papillon-garden\s*\{/);
  assert.doesNotMatch(source, /section-buttons-full-img\.autostyle\.css/);
  assert.doesNotMatch(css, /section-buttons-full-img-container/);
  assert.match(original, /"name": "Buttons Full Img"/);
});
```

- [ ] **Step 4: Add failing settings and responsive-image assertions**

Assert the exact IDs:

```js
const settingIds = [
  'desktop_background_image',
  'mobile_background_image',
  'desktop_text_art',
  'mobile_text_art',
  'cta_label',
  'cta_link',
  'cta_accessible_label',
  'width_mode',
  'enable_entrance_motion',
];
for (const id of settingIds) assert.match(source, new RegExp(`"id": "${id}"`));
```

Also assert two `<picture>` classes, `media="(max-width: 749px)"`, four `image_url` setting references, and blank guards for background and text-art groups.

- [ ] **Step 5: Add failing accessibility and CSS assertions**

Assert:

```js
assert.match(source, /<h2 class="visually-hidden">Papillon Garden<\/h2>/);
assert.match(source, /A dreamy butterfly garden\. Handmade beauty for your fingertips\./);
assert.match(source, /class="unime-papillon-garden__cta"/);
assert.match(source, /aria-label="{{ cta_accessible_label \| default: cta_label \| escape }}"/);
assert.match(css, /--papillon-cta-left:\s*30\.75%/);
assert.match(css, /--papillon-cta-top:\s*84\.15%/);
assert.match(css, /--papillon-cta-width:\s*38\.5%/);
assert.match(css, /white-space:\s*nowrap/);
assert.match(css, /clip-path:\s*polygon\(/);
assert.match(css, /rotate\(-90deg\)/);
assert.match(css, /rotate\(90deg\)/);
assert.match(css, /--papillon-cta-left:\s*13\.9%/);
assert.match(css, /--papillon-cta-top:\s*67\.55%/);
assert.match(css, /--papillon-cta-width:\s*72\.2%/);
assert.match(css, /prefers-reduced-motion:\s*reduce/);
```

- [ ] **Step 6: Verify RED**

```bash
node --test tests/unime-papillon-garden.test.mjs
```

Expected: assertion failure because the new section/CSS are absent, not a syntax/import error.

- [ ] **Step 7: Commit the test**

```bash
git add tests/unime-papillon-garden.test.mjs
git commit -m "test: define Papillon Garden section contract"
```

---

### Task 2: Implement responsive Liquid and schema

**Files:**
- Create: `sections/unime-papillon-garden.liquid`
- Test: `tests/unime-papillon-garden.test.mjs`

**Interfaces:**
- Consumes: Task 1 selector and setting contract.
- Produces: two responsive picture layers, semantic text, real CTA, valid schema.

- [ ] **Step 1: Add the Liquid assignments**

```liquid
{{ 'unime-papillon-garden.css' | asset_url | stylesheet_tag }}

{% liquid
  assign desktop_background_image = section.settings.desktop_background_image
  assign mobile_background_image = section.settings.mobile_background_image
  assign desktop_text_art = section.settings.desktop_text_art
  assign mobile_text_art = section.settings.mobile_text_art
  assign cta_label = section.settings.cta_label | default: 'Explore the collection'
  assign cta_link = section.settings.cta_link
  assign cta_accessible_label = section.settings.cta_accessible_label
  assign width_mode = section.settings.width_mode
  assign enable_entrance_motion = section.settings.enable_entrance_motion
%}
```

Render the outer class as `unime-papillon-garden unime-papillon-garden--{{ width_mode }}` and append `unime-papillon-garden--entrance-motion` only when the checkbox is true. Put both picture layers, semantic copy, and CTA inside `<div class="unime-papillon-garden__stage">`.

- [ ] **Step 2: Add guarded responsive background markup**

Use `<picture class="unime-papillon-garden__background">`, emit a mobile source only when configured, choose desktop or mobile as a nonblank fallback, and use `image_url`/`image_tag` with explicit widths. Never emit an empty `src`.

- [ ] **Step 3: Add guarded transparent text artwork**

Use `<picture class="unime-papillon-garden__text-art" aria-hidden="true">` with the same fallback logic. Render the image with `alt: ''` because equivalent semantic copy follows.

- [ ] **Step 4: Add semantic copy and the real CTA**

```liquid
<h2 class="visually-hidden">Papillon Garden</h2>
<p class="visually-hidden">A dreamy butterfly garden. Handmade beauty for your fingertips.</p>

{% if cta_label != blank and cta_link != blank %}
  <a
    class="unime-papillon-garden__cta"
    href="{{ cta_link }}"
    aria-label="{{ cta_accessible_label | default: cta_label | escape }}"
  >
    <span class="unime-papillon-garden__cta-mark" aria-hidden="true">✥</span>
    <span class="unime-papillon-garden__cta-label">{{ cta_label | escape }}</span>
    <span class="unime-papillon-garden__cta-mark" aria-hidden="true">✥</span>
  </a>
{% endif %}
```

Do not render a fake button when the link is blank.

- [ ] **Step 5: Add minimal schema**

Use the nine exact IDs from Task 1. Types: four `image_picker`, two `text`, one `url`, one `select`, one `checkbox`. `width_mode` options are `full_width` and `page_width`; default `full_width`. Motion defaults to `false`. Preset name: `Buttons Full Img Second`.

- [ ] **Step 6: Run tests**

```bash
node --test tests/unime-papillon-garden.test.mjs
```

Expected: Liquid/schema tests pass and CSS assertions fail.

- [ ] **Step 7: Commit Liquid**

```bash
git add sections/unime-papillon-garden.liquid
git commit -m "feat: add Papillon Garden section markup"
```

---

### Task 3: Implement scoped responsive CSS and CTA motion

**Files:**
- Create: `assets/unime-papillon-garden.css`
- Test: `tests/unime-papillon-garden.test.mjs`

**Interfaces:**
- Consumes: Task 2 classes.
- Produces: reference ratios, crop, coordinates, polygon outline, interaction, reduced motion.

- [ ] **Step 1: Add shell and layers**

```css
.unime-papillon-garden {
  position: relative;
  width: 100%;
  overflow: hidden;
  container-type: inline-size;
  background: #f8f1ec;
}

.unime-papillon-garden__stage {
  position: relative;
  width: 100%;
  aspect-ratio: 1672 / 941;
  overflow: hidden;
  isolation: isolate;
  --papillon-cta-left: 30.75%;
  --papillon-cta-top: 84.15%;
  --papillon-cta-width: 38.5%;
}
```

Place background and text-art pictures absolutely; background uses `object-fit: cover`, art uses `object-fit: contain`, and desktop text art uses `clip-path: inset(0 0 17% 0)`.

- [ ] **Step 2: Build the two-layer polygon CTA**

Position from the custom properties. Use the clipped burgundy parent for the continuous outer edge and an inset ivory `::before` polygon for fill. Keep label and marks above pseudo-elements with explicit z-index. Require `white-space: nowrap` and a minimum 44px touch target.

- [ ] **Step 3: Add approved desktop hover/focus**

Use `.unime-papillon-garden__cta:is(:hover, :focus-visible)`. The left mark uses `translateX(-5px) rotate(-90deg) scale(1.08)`; right uses `translateX(5px) rotate(90deg) scale(1.08)`. Label rises 1px and expands tracking. Duration is 260–280ms. Add a visible focus outline.

- [ ] **Step 4: Add mobile container rules**

```css
@container (max-width: 749px) {
  .unime-papillon-garden__stage {
    aspect-ratio: 941 / 1672;
    --papillon-cta-left: 13.9%;
    --papillon-cta-top: 67.55%;
    --papillon-cta-width: 72.2%;
  }

  .unime-papillon-garden__text-art {
    clip-path: inset(0 0 38% 0);
  }
}
```

Scale type/gaps in `cqw`; keep one-line text. On mobile marks translate at most 1px while retaining opposite rotation and visible z-index.

- [ ] **Step 5: Add fallbacks, optional entrance motion, and reduced motion**

Support the page-width modifier without global CSS. Keep an ivory fallback stage when images are absent. Add one opacity/translate entrance animation scoped to `.unime-papillon-garden--entrance-motion`; no animation runs when the class is absent. Under `prefers-reduced-motion: reduce`, disable both entrance and CTA translation/rotation/transitions while retaining focus indication and outline-color change.

- [ ] **Step 6: Verify GREEN and inherited baseline**

```bash
node --test tests/unime-papillon-garden.test.mjs
node --test tests/unime-cart-drawer.test.mjs
node --test tests/unime-club-page.test.mjs
```

Expected: Papillon suite passes; Cart Drawer remains 15/15 and Rewards remains 17/17.

- [ ] **Step 7: Commit CSS**

```bash
git add assets/unime-papillon-garden.css
git commit -m "feat: style Papillon Garden campaign section"
```

---

### Task 4: Package the component library

**Files:**
- Create: library source copies, four docs, and `previews/.gitkeep`.
- Modify: `shopify-section-library/section-index.md`
- Test: `tests/unime-papillon-garden.test.mjs`

**Interfaces:**
- Consumes: final Task 2/3 theme source.
- Produces: exact reusable copies and honest local-validation documentation.

- [ ] **Step 1: Add a failing library parity test**

```js
test('component library copies match theme source exactly', async () => {
  const section = await read('sections/unime-papillon-garden.liquid');
  const css = await read('assets/unime-papillon-garden.css');
  const librarySection = await read('shopify-section-library/sections/unime-papillon-garden/source/sections/unime-papillon-garden.liquid');
  const libraryCss = await read('shopify-section-library/sections/unime-papillon-garden/source/assets/unime-papillon-garden.css');
  const readme = await read('shopify-section-library/sections/unime-papillon-garden/README.md');

  assert.equal(librarySection, section);
  assert.equal(libraryCss, css);
  assert.match(readme, /Local structural validation/);
  assert.match(readme, /Shopify Theme Preview remains pending separate authorization/);
});
```

Run the focused test and expect failure because the library folder is absent.

- [ ] **Step 2: Create byte-identical library source copies**

After copying, verify:

```bash
cmp sections/unime-papillon-garden.liquid shopify-section-library/sections/unime-papillon-garden/source/sections/unime-papillon-garden.liquid
cmp assets/unime-papillon-garden.css shopify-section-library/sections/unime-papillon-garden/source/assets/unime-papillon-garden.css
```

Expected: no output and exit 0.

- [ ] **Step 3: Write the documentation**

Document four image settings and ratios, CTA settings, CSS-only behavior, zero third-party dependencies, missing-image fallback, installation order, original-section isolation, local structural validation, and the fact that Shopify Theme Preview remains pending separate authorization. Do not claim storefront screenshots.

- [ ] **Step 4: Add the index entry and preview placeholder**

Add one `Unime Papillon Garden` entry pointing to `sections/unime-papillon-garden/`. Add `previews/.gitkeep`; do not add the reference artwork as a claimed rendered preview.

- [ ] **Step 5: Verify GREEN**

```bash
node --test tests/unime-papillon-garden.test.mjs
```

Expected: all tests, including parity, pass.

- [ ] **Step 6: Commit package**

```bash
git add tests/unime-papillon-garden.test.mjs shopify-section-library/sections/unime-papillon-garden shopify-section-library/section-index.md
git commit -m "docs: add Papillon Garden section library package"
```

---

### Task 5: Validate and audit final local scope

**Files:**
- Validate: all new Papillon Garden files.
- Read only: protected original files.

**Interfaces:**
- Consumes: completed local implementation.
- Produces: evidence-backed local completion with no remote/Shopify mutation.

- [ ] **Step 1: Run Shopify validation**

```bash
OPT_OUT_INSTRUMENTATION=true node /Users/weipeisen/.codex/skills/shopify-liquid/scripts/validate.mjs \
  --theme-path /Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-buttons-full-img-second \
  --files sections/unime-papillon-garden.liquid \
  --model gpt-5 --client-name codex --client-version desktop \
  --artifact-id papillon-garden-section-01 --revision 1
```

Expected: pass. On a reported Liquid error, search the named tag/filter/object, fix only that issue, increment revision, and retry up to three attempts.

- [ ] **Step 2: Run all targeted tests together**

```bash
node --test tests/unime-papillon-garden.test.mjs tests/unime-cart-drawer.test.mjs tests/unime-club-page.test.mjs
```

Expected: zero failures, skips, or cancellations.

- [ ] **Step 3: Run integrity checks**

```bash
git diff --check
git diff --cached --check
git fsck --connectivity-only --no-dangling
```

Expected: pass.

- [ ] **Step 4: Recheck protected hashes**

Repeat Task 1 hashes and require exact equality. Any mismatch is a stop condition; do not restore automatically.

- [ ] **Step 5: Audit exact scope**

```bash
git status --short --branch --untracked-files=all
git diff --name-status 16674e55f3b2decc92de467ea179d88df41310ca..HEAD
git log --oneline --decorate 16674e55f3b2decc92de467ea179d88df41310ca..HEAD
```

Expected: only planned Papillon Garden files, component index, plan, and targeted commits.

- [ ] **Step 6: Report the local-only boundary**

Report branch/full SHA, files, test totals, validator result, protected-hash equality, and worktree status. State explicitly that Shopify visual QA is not claimed because Theme Dev Preview was not authorized and that no push, PR, upload, sync, or publish occurred.
