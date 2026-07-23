# Unime Club Rewards Page Design QA

- Source visual truth: `/Users/weipeisen/Desktop/Code-代码相关/Unime-nails/产品section系列/reward 详情/reward-1.png`
- Source viewport: 864 × 1821 px desktop composition
- Browser-rendered implementation screenshots:
  - Desktop hero: `/private/tmp/unime-club-desktop-qa.png`
  - Mobile hero: `/private/tmp/unime-club-mobile-qa.jpg`
  - Source and implementation comparison: `/private/tmp/unime-club-source-vs-implementation.png`
- Preview environment: Shopify unpublished theme `184919195832`, template `page.unime-club`, previewed and saved through the Theme Editor without publishing
- Browser-rendered states: desktop, Shopify mobile preview (approximately 390 px storefront width), missing-image fallback, FAQ open, FAQ closed
- Primary interactions tested: template selection; desktop/mobile switching; native FAQ disclosure open/close
- Console errors checked: yes. Logged warnings and hot-reload reconnection messages came from Shopify Admin/Theme Editor CDN code; no error was attributed to an `unime-club` section or asset.

**Findings**

- No actionable P0, P1, or P2 issue remains in the approved missing-image state.

- [P3] Merchant photography can improve reference fidelity
  Location: hero, member benefits, and referral sections.
  Evidence: the source uses five photo-led regions; the implementation comparison intentionally shows the user-approved blank-image fallback, with the layout reflowing instead of rendering broken images or placeholder boxes.
  Impact: the page is usable and visually coherent, but less editorial and less emotionally rich than the supplied reference.
  Fix: later assign original Unime photography through the existing image-picker settings and provide meaningful alt text. No code change is required.

**Required Fidelity Surfaces**

- Fonts and typography: the theme's existing display and body typography preserve the reference's editorial hierarchy; desktop and mobile wrapping remain readable. The image-free hero centers the H1 by design.
- Spacing and layout rhythm: section spacing, divider rhythm, earning-rule density, reward-card balance, FAQ columns, and mobile stacking were visually checked. No horizontal overflow or clipped persistent control was observed.
- Colors and visual tokens: the burgundy, blush, warm neutral, border, and muted-text palette consistently follows the reference and current Unime theme.
- Image quality and asset fidelity: images are intentionally unset under the approved fallback requirement. No screenshot crop, fake placeholder, CSS drawing, emoji, or broken image is rendered.
- Copy and content: visible values match the active program evidence supplied for this build: join 100, purchase 5, visit 5 weekly, birthday 150, referral 200, and rewards at 500/NZ$5 and 1,000/NZ$10. Unsupported review, expiry, stacking, and return claims are not presented as facts.

**Open Questions**

- A stable direct LoyaltyLion Customer Account destination has not been confirmed. Editable CTA URLs currently fall back to Shopify Customer Accounts.
- A hidden Shopify Page named `Unime Club` was created with handle `unime-club` and template suffix `unime-club`. It remains unpublished. A merchant must still review the page and decide whether or when it should become public.

**Implementation Checklist**

- Completed: verify the seven-section template in Development Theme `184919195832`.
- Completed: verify desktop and approximately 390 px mobile layouts.
- Completed: verify the FAQ default-open state and open/close interaction.
- Completed: verify the no-image state renders cleanly.
- Optional merchant follow-up: assign original photography and alt text.
- Optional merchant follow-up: review the hidden Unime Club page and explicitly approve any future publication.
- Optional integration follow-up: replace account fallback URLs with confirmed LoyaltyLion destinations.

**Focused Region Comparison**

- Hero: hierarchy, burgundy CTA, supporting copy, and centered missing-image fallback were compared.
- Program overview: four steps, five earning rules, and two verified reward cards were compared at readable scale.
- Benefits/referral/FAQ: card spacing, referral hierarchy, two-column desktop FAQ, and native disclosure behavior were compared.
- Mobile: hero, steps, earning rules, rewards, and benefits were checked in Shopify's mobile preview; content stacks without horizontal overflow.

**Comparison History**

- Pass 1: blocked because the Shopify-rendered template was unavailable. Root cause was `.shopifyignore` excluding `templates/*.json`.
- Fix: added `!templates/page.unime-club.json`, added a regression test, and uploaded only the new template to Development Theme `184919195832`.
- Pass 2: source and browser-rendered desktop captures were combined in one comparison image. Desktop, mobile, missing-image, and FAQ states were checked. No actionable P0/P1/P2 issue remained; photography difference is explicitly accepted for this iteration.

## 2026-07-21 Typography, Fade, And Lace Iteration

- Selected visual target: `/Users/weipeisen/.codex/generated_images/019f740b-9936-7573-b994-2fdc194f752d/exec-4919c556-e9f3-4a16-bedc-67044675f152.png`.
- Playfair Display section headings and the Pinyon Script hero accent were checked in Shopify's desktop and mobile Theme Editor previews.
- Hero and Referral contain responsive desktop and mobile fade layers. Their no-image fallback remains intentionally blank and coherent; final photo-specific crop tuning remains a merchant follow-up after images are assigned.
- `assets/unime-club-lace-ornament.png` was uploaded to Shopify Files and selected in the Final CTA image picker at 70% opacity.
- The mirrored lace placement was visually checked at desktop and approximately 390 px mobile width. The decoration remains behind the CTA content and the actions remain readable and usable.
- A desktop no-image Hero header-overlap issue found during visual QA was fixed with overlay-safe top spacing and regression coverage.
- The updated Hero file and lace setting were saved only to unpublished theme `184919195832`; the live theme was not modified or published.
- Automated structural tests pass for all 17 checks. The prior targeted Shopify Liquid validation remains valid; the final follow-up changes are CSS spacing and test/documentation only.

final result: passed for the approved missing-image state
