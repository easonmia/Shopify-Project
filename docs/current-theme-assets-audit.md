# Current Theme Assets Audit

This audit records the Shopify theme assets currently visible in the repository. It is intended for portfolio organisation, GitHub documentation, and Obsidian study notes. It does not recommend deleting, renaming, or moving production theme files.

## Repository Context

- Theme folder: `uni-horizon-nails-main`
- Current git branch observed: `feature/unime-filter-drawer`
- Theme type: Shopify Online Store 2.0 theme using Liquid sections, JSON templates, snippets, CSS assets, JavaScript assets, and theme editor schemas.
- Important caution: `shopify.theme.toml` contains store connection configuration and should be treated as sensitive project configuration.

## Custom And Portfolio-Relevant Sections

| File name | Display name from schema | Type | Purpose | Main features | Related files | Portfolio-ready | Needs cleanup | Copy into section library |
|---|---|---|---|---|---|---|---|---|
| `sections/press-on-guide.liquid` | Press-On Nail Guide | section / page feature | Educational guide page for press-on nail sizing, preparation, application, and removal. | 48 settings, 6 block types, responsive guide content, supporting imagery, guide-specific CSS/JS. | `templates/page.press-on-guide.json`, `assets/press-on-guide.css`, `assets/press-on-guide.js`, `assets/butterfly-bp- desktop.png`, `assets/butterfly-bp-mobile.png` | Yes, with screenshots | Medium: long file and many settings should be documented before refactor | Yes, reference only |
| `sections/unime-faq-guide.liquid` | Unime FAQ Guide | section / page feature | FAQ and help-guide experience for customer education. | 32 settings, 3 block types, FAQ UI, guide layout, dedicated CSS/JS. | `templates/page.unime-faq.json`, `assets/unime-faq-guide.css`, `assets/unime-faq-guide.js` | Yes, with interaction screenshots | Medium: verify accessibility states and keyboard behaviour | Yes, reference only |
| `sections/unime-butterfly-hero.liquid` | Unime Butterfly Hero | section | Brand hero section for Unime Nails visual identity. | 7 settings, responsive desktop/mobile imagery, editorial hero layout. | `assets/butterfly-bp- desktop.png`, `assets/butterfly-bp-mobile.png` | Yes | Low: document image requirements and fallback behaviour | Yes, reference only |
| `sections/unime-split-collection-feature.liquid` | Unime Split Collection | section | Split editorial/product collection feature. | 11 settings, responsive split layout, collection-led merchandising pattern. | Related collection/product context in theme editor | Yes | Low/medium: confirm product and collection empty states | Yes, reference only |
| `sections/section-arc-drag-media-carousel.liquid` | Arc drag media carousel | section | Curved/arc media carousel for visual storytelling. | 27 settings, 1 block type, custom media carousel layout. | `assets/section-arc-drag-media-carousel.autostyle.css` | Yes, strong visual portfolio value | Medium/high: verify drag interaction, mobile behaviour, and reduced-motion handling | Yes, reference only |
| `sections/section-elliptical-rotation-chart.liquid` | Elliptical media carousel | section | Elliptical rotating media carousel. | 23 settings, 1 block type, non-standard carousel geometry. | `assets/section-elliptical-rotation-chart.autostyle.css` | Yes, strong visual portfolio value | Medium/high: check accessibility and motion controls | Yes, reference only |
| `sections/section-banner-message.liquid` | Banner Message | section | Merchant-editable banner message block. | 16 settings, scoped styling, banner content pattern. | `assets/section-banner-message.autostyle.css` | Yes | Low: capture before/after and editor settings | Yes, reference only |
| `sections/section-button-cirecle-half-image.liquid` | Button Circle Half Image | section | Image and button layout with circular/half-image visual treatment. | 6 settings, 1 block type, image snippet rendering. | `assets/section-button-circle-half-image.autostyle.css`, `snippets/image.liquid` | Maybe | Medium: filename contains `cirecle`, document but avoid renaming production file now | Optional |
| `sections/section-buttons-full-img.liquid` | Buttons Full Img | section | Full-image call-to-action section with buttons. | 9 settings, 1 block type, image rendering. | `assets/section-buttons-full-img.autostyle.css`, `snippets/image.liquid` | Maybe | Low/medium: verify responsive image behaviour | Optional |
| `sections/section-eight-asymmetric-card.liquid` | Eight Asymmetric Card | section | Asymmetric editorial card layout. | 3 settings, 1 block type, image-based layout. | `assets/section-eight-asymmetric-card.autostyle.css`, `snippets/image.liquid` | Yes, if screenshots are strong | Low/medium: document intended content limits | Yes, reference only |
| `sections/section-eight-card-slide.liquid` | Eight Card Slide | section | Product/card slide section. | 5 settings, 1 block type, product card rendering. | `assets/section-eight-card-slide.autostyle.css`, `snippets/new-product-card.liquid`, `src/scss/entry/section-eight-card-slide.scss` | Yes | Medium: current git status shows active edits; finish QA before presenting | Yes, reference only |
| `sections/section-info-bar.liquid` | Info Bar | section | Short trust/info bar for small messages or service highlights. | 1 block type, image snippet rendering. | `assets/section-info-bar.autostyle.css`, `snippets/image.liquid` | Maybe | Low: needs usage screenshot and content example | Optional |
| `sections/section-one-two-tiles.liquid` | One Two Tiles / One Two Title preset | section | Two-tile editorial/product layout. | 1 block type, image snippet rendering. | `assets/section-one-two-tiles.autostyle.css`, `snippets/image.liquid` | Maybe | Low: schema name and preset wording should be documented | Optional |
| `sections/section-seven-banner-title.liquid` | Seven Banner Title | section | Banner/title visual section. | 6 settings, 1 block type, image snippet rendering. | `assets/section-seven-banner-title.autostyle.css`, `snippets/image.liquid` | Maybe | Low: collect usage context | Optional |
| `sections/section-three-banner-title.liquid` | Three Banner Title | section | Compact banner/title visual section. | 1 setting, 1 block type, image snippet rendering. | `assets/section-three-banner-title.autostyle.css`, `snippets/image.liquid` | Maybe | Low: collect usage context | Optional |
| `sections/announcement-marquee.liquid` | No schema name found | section | Announcement marquee pattern. | Marquee-style announcement content. | `assets/announcement-marquee.css`, `assets/announcement-bar.js`, `assets/marquee.js` | Maybe | Medium: verify schema availability and editor controls | Optional |
| `sections/section-unime-club-social.liquid` | Unime club social | section | Club/social signup or community brand area. | 58 settings, brand/community content, custom layout. | Inline section styles | Yes, if live page context exists | Medium/high: long file; document settings and empty states | Yes, reference only |
| `sections/section-unime-footer.liquid` | Unime footer | section | Custom footer system for Unime brand. | 54 settings, 1 block type, inline CSS and JavaScript, icon rendering. | `snippets/icon.liquid` | Yes, but treat as global system | High: global footer changes require approval before future edits | Yes, reference only |
| `sections/section-hero-slider.liquid` | 全屏轮播 + 透明搜索栏 | section | Full-screen slider with transparent search/header concept. | 7 settings, 1 block type. | Header/search context | Maybe | Medium: verify naming, accessibility, and global header impact | Optional |

## Core Theme Sections Found

The repository also contains standard or base-theme sections that support the storefront but are less central to the current portfolio story:

`_blocks.liquid`, `carousel.liquid`, `collection-links.liquid`, `collection-list.liquid`, `custom-liquid.liquid`, `divider.liquid`, `featured-blog-posts.liquid`, `featured-product-information.liquid`, `featured-product.liquid`, `footer-utilities.liquid`, `footer.liquid`, `header-announcements.liquid`, `header.liquid`, `hero.liquid`, `layered-slideshow.liquid`, `logo.liquid`, `main-404.liquid`, `main-blog-post.liquid`, `main-blog.liquid`, `main-cart.liquid`, `main-collection-list.liquid`, `main-collection.liquid`, `main-page.liquid`, `marquee.liquid`, `media-with-content.liquid`, `password-footer.liquid`, `password.liquid`, `predictive-search-empty.liquid`, `predictive-search.liquid`, `product-hotspots.liquid`, `product-information.liquid`, `product-list.liquid`, `product-recommendations.liquid`, `quick-order-list.liquid`, `search-header.liquid`, `search-results.liquid`, `section-rendering-product-card.liquid`, `section.liquid`, and `slideshow.liquid`.

## JSON Templates Found

| File name | Type | Main sections referenced | Purpose | Portfolio relevance |
|---|---|---|---|---|
| `templates/page.press-on-guide.json` | page template | `press-on-guide` | Custom page template for the Press-On Nail Guide. | High |
| `templates/page.unime-faq.json` | page template | `unime-faq-guide` | Custom page template for FAQ guide content. | High |
| `templates/page.contact.json` | page template | Uses base page/contact structure | Contact page template. | Low |
| `templates/page.json` | page template | Base page structure | Generic page template. | Low |
| `templates/index.json` | home template | Base home structure | Homepage layout. | Medium if custom sections are placed here in Shopify admin |
| `templates/collection.json` | collection template | Base collection structure | Collection page and product grid/filter work. | Medium/high because active filter and product-card work exists |
| `templates/product.json` | product template | Base product structure | Product page. | Medium if product-card/global product work is documented carefully |
| `templates/cart.json` | cart template | Base cart structure | Cart page. | Low |
| `templates/search.json` | search template | Base search structure | Search page. | Low/medium because search/filter snippets are active |
| `templates/blog.json`, `templates/article.json`, `templates/404.json`, `templates/list-collections.json`, `templates/password.json` | standard templates | Base theme sections | Supporting storefront templates. | Low |

## Important Snippets Found

| File name | Type | Purpose | Related work | Portfolio relevance |
|---|---|---|---|---|
| `snippets/image.liquid` | snippet | Shared image rendering helper used by several custom visual sections. | Banner/card/tile sections | Medium |
| `snippets/new-product-card.liquid` | snippet | Custom or modified product card rendering. | Eight Card Slide, collection/product cards | High, but needs cleanup documentation |
| `snippets/product-card.liquid` | snippet | Product-card UI. | Collection/product card system | High, but global impact requires caution |
| `snippets/card-gallery.liquid` | snippet | Product/media card gallery. | Product card/gallery work | Medium |
| `snippets/facets-actions.liquid`, `snippets/list-filter.liquid`, `snippets/sorting.liquid` | snippets | Collection filter and sorting UI. | Active filter drawer work | Medium/high |
| `snippets/unime-card-heart.liquid` | snippet | Unime-specific card favourite/heart UI. | Product card enhancement | Medium |
| `snippets/unime-product-badges.liquid` | snippet | Unime-specific product badge display. | Product card enhancement | Medium |
| `snippets/scripts.liquid`, `snippets/stylesheets.liquid` | snippets | Theme-level script/style loading. | Asset integration | Medium, but changes can be global |
| `snippets/icon.liquid` | snippet | Shared icon rendering. | Unime footer and global UI | Medium |

## Important CSS / JS Assets Found

| File name | Type | Purpose | Related files | Portfolio relevance |
|---|---|---|---|---|
| `assets/press-on-guide.css` | asset | Guide page styling. | `sections/press-on-guide.liquid` | High |
| `assets/press-on-guide.js` | asset | Guide page interaction. | `sections/press-on-guide.liquid` | High |
| `assets/unime-faq-guide.css` | asset | FAQ guide styling. | `sections/unime-faq-guide.liquid` | High |
| `assets/unime-faq-guide.js` | asset | FAQ guide interaction. | `sections/unime-faq-guide.liquid` | High |
| `assets/section-arc-drag-media-carousel.autostyle.css` | asset | Arc carousel styling. | `sections/section-arc-drag-media-carousel.liquid` | High |
| `assets/section-elliptical-rotation-chart.autostyle.css` | asset | Elliptical carousel styling. | `sections/section-elliptical-rotation-chart.liquid` | High |
| `assets/section-banner-message.autostyle.css` | asset | Banner message styling. | `sections/section-banner-message.liquid` | Medium |
| `assets/section-eight-card-slide.autostyle.css` | asset | Eight Card Slide styling. | `sections/section-eight-card-slide.liquid` | High |
| `assets/unime-product-card.autostyle.css`, `assets/unime-card-heart.js`, `assets/unime-filter.autostyle.css` | assets | Current product card/filter visual work. | Product card and filter snippets | High after QA |
| `assets/base.css`, `assets/facets.js` | assets | Global styles and collection filtering behaviour. | Collection/product card/filter changes | High risk, document carefully |

## Custom Pages And Shopify Templates

- Press-On Nail Guide page: `templates/page.press-on-guide.json` renders `sections/press-on-guide.liquid`.
- Unime FAQ page: `templates/page.unime-faq.json` renders `sections/unime-faq-guide.liquid`.
- Collection/product-card related work appears in the default collection/product ecosystem through `main-collection.liquid`, product-card snippets, filters, sorting, and related CSS/JS assets.

## Recommended Portfolio Priorities

1. Press-On Nail Guide page.
2. Unime FAQ Guide.
3. Arc drag media carousel and Elliptical media carousel.
4. Unime Butterfly Hero.
5. Unime Split Collection.
6. Eight Card Slide and product-card presentation work.
7. Banner Message and supporting banner/title sections.
8. Unime club/social and footer, only after global impact is documented.

## Cleanup Later

- Long files such as `section-unime-footer.liquid`, `section-unime-club-social.liquid`, `press-on-guide.liquid`, and carousel sections may benefit from comments, smaller snippets, or clearer setting documentation later.
- Carousel sections need accessibility review for keyboard navigation, screen reader labels, pause/reduced-motion behaviour, and focus states.
- Product card, header, footer, price, discount, policy, SEO, and customer-related areas should continue to require explicit approval before future changes.
- Filename typo `section-button-cirecle-half-image.liquid` should be documented, but not renamed without checking Shopify template/theme references.
