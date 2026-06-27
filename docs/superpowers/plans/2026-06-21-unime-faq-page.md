# Unime FAQ Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium editorial FAQ page for Shopify that matches the approved A direction and follows the existing Press-On Nail Guide implementation pattern.

**Architecture:** Add one custom Shopify section, one scoped stylesheet, one scoped JavaScript file for accordion/navigation behavior, and one JSON page template. Keep FAQ content editable through section blocks and use CSS variables for merchant-editable colors.

**Tech Stack:** Shopify Liquid, Shopify JSON templates, scoped CSS asset, vanilla JavaScript, Node-based structural validation script.

---

### Task 1: Validation Guard

**Files:**
- Create: `scripts/check-unime-faq-page.mjs`

- [x] **Step 1: Write a failing structural test**

Create a Node script that checks for the expected section, assets, template, schema blocks, accordion hooks, navigation hooks, and `.gitignore` exception.

- [x] **Step 2: Run the test to verify it fails**

Run: `node scripts/check-unime-faq-page.mjs`

Expected before implementation: FAIL because the FAQ files do not exist.

### Task 2: Shopify FAQ Section

**Files:**
- Create: `sections/unime-faq-guide.liquid`
- Create: `assets/unime-faq-guide.css`
- Create: `assets/unime-faq-guide.js`

- [ ] **Step 1: Build section markup**

Render an editorial hero, topic navigation, FAQ groups, support cards, and signoff. Use block types `topic`, `faq_item`, and `support_card`.

- [ ] **Step 2: Build scoped CSS**

Match the approved A design: cream background, rose headings, serif hero, sticky desktop nav, horizontal mobile topic chips, 8px cards, and accessible accordion rows.

- [ ] **Step 3: Build scoped JavaScript**

Add accordion toggles, one-open-per-topic behavior, active topic updates, and smooth scrolling with header offset.

### Task 3: Page Template

**Files:**
- Create: `templates/page.unime-faq.json`
- Modify: `.gitignore`

- [ ] **Step 1: Add default FAQ content**

Seed the template with Unime-owned FAQ copy inspired by the reference structure without directly copying the competitor answers.

- [ ] **Step 2: Track the template**

Add `!templates/page.unime-faq.json` to `.gitignore` next to the existing guide page exception.

### Task 4: Verification

**Files:**
- Read/validate: all files above

- [ ] **Step 1: Run structural test**

Run: `node scripts/check-unime-faq-page.mjs`

Expected: PASS.

- [ ] **Step 2: Run Shopify Liquid validation**

Run the Shopify Liquid skill validator against the new section content.

- [ ] **Step 3: Report usage**

Tell the user the template name to assign in Shopify: `page.unime-faq`.
