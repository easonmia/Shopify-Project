# Repo Decisions And Missing Assets

## Decisions Made

1. Keep production Shopify theme files in the existing theme folders.
2. Add reusable-section documentation under `shopify-section-library/sections/`.
3. Do not copy full production section code into the library yet.
4. Add the two provided Theme Editor screenshots as project evidence.
5. Keep README bilingual and beginner-friendly.
6. Adjust `.gitignore` so normal `.liquid`, `.md`, `.json`, `.css`, `.js`, and preview image files can be committed.

## Why The `.gitignore` Change Matters

Many existing sections depend on files like:

- `templates/*.json`
- `sections/*.json`
- `assets/*.autostyle.css`

If those files are ignored, a GitHub repo may look incomplete and future reusable sections may not include their real dependencies.

## Images Still Needed From The User

The current uploaded screenshots show the Theme Editor section list, not the final storefront design. For portfolio quality, please collect:

- Desktop storefront screenshot for each important section.
- Mobile storefront screenshot for each important section.
- Theme Editor settings panel screenshot for complex sections.
- GIF or video for carousel, FAQ, and guide interactions.
- Before / after screenshot if the section replaced an older design.

## Priority Screenshot List

1. Press-On Nail Guide.
2. Unime FAQ Guide.
3. Arc drag media carousel.
4. Elliptical media carousel.
5. Unime Butterfly Hero.
6. Unime Contact Page.
7. Unime Split Collection.
8. Eight Card Slide.

## Possible Trouble Later

- Some section files may be too project-specific to become reusable without cleanup.
- Page sections such as Contact, Shipping Returns, and Terms Legals may include policy/support content and should be documented carefully.
- Carousel sections need accessibility review before portfolio claims.
- Global files such as header, footer, product card, price, discount, policy, SEO, and customer-related areas should require explicit approval before edits.
- The local repo currently has no remote configured in this checkout, so pushing to GitHub will need a remote URL or GitHub setup step.
