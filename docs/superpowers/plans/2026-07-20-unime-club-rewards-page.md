# Unime Club Rewards Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an editable, responsive public Unime Club rewards introduction page without duplicating LoyaltyLion account functionality.

**Architecture:** Seven self-contained Shopify sections are composed by one JSON page template. Every section uses scoped `unime-club-*` selectors, native Liquid/schema, responsive `image_picker` rendering, and state-neutral account links.

**Tech Stack:** Shopify Liquid, JSON section schemas, HTML, component-scoped CSS, Node.js built-in test runner, Shopify Theme Check.

## Global Constraints

- Keep Header, announcement bar, navigation, account UI, cart, Footer, and footer newsletter untouched.
- Do not render live points, calculate rewards, initialize LoyaltyLion, expose referral URLs, or create authentication.
- Use only the verified LoyaltyLion values listed in the design document.
- Empty image settings render no image element and no fixed placeholder.
- Use one logical H1, semantic structure, visible focus, 44px touch targets, and no horizontal overflow.
- Do not Commit, Push, create a PR, upload to Shopify, or publish without separate explicit approval.

---

### Task 1: Contract Tests

**Files:**
- Create: `tests/unime-club-page.test.mjs`

**Interfaces:**
- Consumes: the approved file list and safety rules.
- Produces: executable structural checks for later section and template tasks.

- [ ] **Step 1: Write tests before production files exist**

Use `node:test` and `node:assert/strict` to assert all seven section files and the template exist; every section contains one parseable schema, a scoped root class, a preset, and no LoyaltyLion integration markers; the template contains the seven section types in the approved order; image sections guard `image_tag` behind nonblank settings; the FAQ contains `details` and `summary`; only the hero contains an H1.

- [ ] **Step 2: Verify RED**

Run: `node --test tests/unime-club-page.test.mjs`

Expected: FAIL because `sections/unime-club-hero.liquid` and the other production files do not exist.

### Task 2: Hero And How-It-Works Sections

**Files:**
- Create: `sections/unime-club-hero.liquid`
- Create: `sections/unime-club-how-it-works.liquid`

**Interfaces:**
- Consumes: Shopify account routes and theme font variables.
- Produces: the single page H1, two account actions, and step blocks used by the template.

- [ ] **Step 1: Implement the hero**

Add guarded desktop/mobile responsive images, copy-first or image-first mobile order, account-route fallback, editable colors and spacing, and no-image grid reflow.

- [ ] **Step 2: Implement the four-step section**

Add repeatable `step` blocks with optional uploaded icons, semantic ordered-list markup, four/two/one-column responsive layouts, and `block.shopify_attributes`.

- [ ] **Step 3: Run the contract test**

Run: `node --test tests/unime-club-page.test.mjs`

Expected: still FAIL only for production files belonging to later tasks.

### Task 3: Program Overview

**Files:**
- Create: `sections/unime-club-program-overview.liquid`

**Interfaces:**
- Consumes: verified earning/reward values and account-route fallback.
- Produces: `earning_rule` and `reward` block renderers in one section.

- [ ] **Step 1: Implement verified earning rows**

Default blocks must be: Join the program—100 points; Make a purchase—5 points; Visit online shop—5 points once per week; Happy Birthday—150 points; Refer a friend—200 points.

- [ ] **Step 2: Implement verified reward cards**

Default blocks must be: 500 points—NZ$5 voucher and 1,000 points—NZ$10 voucher. The View My Points URL remains editable and falls back to the account route when blank.

- [ ] **Step 3: Run the contract test**

Run: `node --test tests/unime-club-page.test.mjs`

Expected: still FAIL only for production files belonging to later tasks.

### Task 4: Benefits And Referral

**Files:**
- Create: `sections/unime-club-member-benefits.liquid`
- Create: `sections/unime-club-referral.liquid`

**Interfaces:**
- Consumes: editable image settings and account-route fallback.
- Produces: benefit-card blocks and a public referral introduction.

- [ ] **Step 1: Implement benefits**

Add three default cards—Early Access to Handmade Drops, Birthday Rewards, Member-only Offers & Notes—with optional images/icons/links and one-column mobile layout.

- [ ] **Step 2: Implement referral**

State the verified 10% friend offer, NZ$10 qualifying spend, and 200-point referrer reward without generating a referral link. Guard the image and reflow copy when it is blank.

- [ ] **Step 3: Run the contract test**

Run: `node --test tests/unime-club-page.test.mjs`

Expected: still FAIL only for FAQ, final CTA, and template.

### Task 5: FAQ And Final CTA

**Files:**
- Create: `sections/unime-club-faq.liquid`
- Create: `sections/unime-club-final-cta.liquid`

**Interfaces:**
- Consumes: editable contact link and account-route fallback.
- Produces: accessible FAQ disclosure blocks and final conversion actions.

- [ ] **Step 1: Implement FAQ**

Use native `details`/`summary`. Default answers may explain earning timing and account access, but return, expiry, and stacking answers must direct customers to current Unime Club terms/support instead of asserting unverified rules.

- [ ] **Step 2: Implement final CTA**

Add the approved heading and two buttons, stack buttons on mobile, and use the same safe account routing as the hero.

- [ ] **Step 3: Run the contract test**

Run: `node --test tests/unime-club-page.test.mjs`

Expected: still FAIL only because the JSON template is absent.

### Task 6: JSON Template

**Files:**
- Create: `templates/page.unime-club.json`

**Interfaces:**
- Consumes: all seven section types and their block schemas.
- Produces: a Theme Editor-assignable page template with reference-aligned defaults.

- [ ] **Step 1: Compose sections and defaults**

Declare all seven types in order: hero, how it works, program overview, member benefits, referral, FAQ, final CTA. Populate only verified reward/referral values and policy-safe FAQ answers.

- [ ] **Step 2: Verify GREEN**

Run: `node --test tests/unime-club-page.test.mjs`

Expected: PASS.

### Task 7: Shopify And Repository Validation

**Files:**
- Validate all eight production files and the test file.

**Interfaces:**
- Consumes: completed implementation.
- Produces: evidence for schema, Liquid, JSON, whitespace, and scope safety.

- [ ] **Step 1: Parse JSON and run contract tests**

Run: `node --test tests/unime-club-page.test.mjs`

Expected: PASS with zero failures.

- [ ] **Step 2: Run Shopify validation**

Run the Shopify Liquid skill validator with `--theme-path` and the eight production files, then run the repository's available Theme Check command.

- [ ] **Step 3: Check whitespace and scope**

Run: `git diff --check`, `git status --short`, and `git diff --stat`.

Expected: no whitespace errors; only approved Rewards-page files and documentation/tests are changed.

- [ ] **Step 4: Report browser limits honestly**

If no approved local Shopify development session is started, report logged-in routing, Theme Editor reloads, and viewport screenshots as not browser-verified rather than claiming success.
