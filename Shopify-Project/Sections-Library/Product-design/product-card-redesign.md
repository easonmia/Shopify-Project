# Product Card Redesign Case Study

中文：这是一个 Shopify 产品卡片优化 mini project，目标是把 Unime Nails 的产品列表卡片从“图片和文字挤在一起”的状态，调整为更清晰、更适合浏览和作品集展示的组件。

English: This mini project documents a Shopify product card redesign for Unime Nails. The goal was to improve product browsing clarity, keep the card reusable, and preserve existing Shopify product data behavior.

## 1. Project Summary 项目概览

中文：我优化了 Shopify collection 页面和首页 slider collection 中的产品卡片。核心改动包括：固定产品图比例、拆分图片区域和文字区域、统一标题与价格对齐、保留 badge/price/sold-out 数据逻辑，并为多图产品加入更柔和的 hover 图片渐变效果。

English: I redesigned product cards across collection grids and the homepage slider collection. The main improvements include stable image ratios, separated media and text areas, aligned title and price spacing, preserved badge/price/sold-out data, and softer hover transitions for products with multiple images.

## 2. Problem Before Redesign 改版前问题

中文：

- 产品标题和价格太靠近卡片边缘，视觉上显得拥挤。
- 图片和文字信息没有形成清晰分区，可读性较弱。
- collection 页面和 slider collection 的产品卡样式不统一。
- 多图片产品 hover 切换太快，像“跳图”，不够柔和。
- 单图片产品 hover 没有反馈，页面互动感不够统一。

English:

- Product titles and prices were too close to the card edges.
- Image and product information were not visually separated.
- Collection cards and slider cards did not feel fully consistent.
- Multi-image hover changes felt too abrupt.
- Single-image products had little hover feedback.

## 3. Design Goal 设计目标

中文：

- 让产品图成为第一视觉重点。
- 让标题和价格在独立文字区域内清晰展示。
- 保持品牌方向：柔和、精致、带一点手作和 feminine 的感觉。
- 保留 Shopify 原有产品数据和动态逻辑。
- 不为了视觉效果硬编码产品内容。

English:

- Make product imagery the primary visual focus.
- Place title and price in a clear details area.
- Match the brand direction: soft, refined, handmade, and feminine.
- Preserve Shopify's existing product data and dynamic behavior.
- Avoid hardcoding product-specific content in the theme.

## 4. Files Changed 修改文件

中文：下面是运行中的 Shopify theme 里实际涉及的文件。为了让 GitHub PR 保持干净，这个 portfolio 分支把它们复制到 `product-card-redesign-source/`，而不是直接提交到仓库根目录的 theme 路径。

English: The table below describes the files involved in the working Shopify theme. To keep the GitHub PR clean, this portfolio branch stores curated copies under `product-card-redesign-source/` instead of committing them into the root theme paths.

| File 文件 | Role 作用 |
| --- | --- |
| `snippets/product-card.liquid` | Main Shopify product card wrapper. It connects the card to the `product` object, variant URL, title, price, and quick-add CSS variables. |
| `blocks/_product-card-gallery.liquid` | Product media/gallery block. It renders the card gallery and injects shared Unime product badges into the image area. |
| `assets/unime-product-card.autostyle.css` | Main custom styling for collection product cards, badges, image ratios, text spacing, price alignment, and hover effects. |
| `assets/product-card.js` | Product card behavior. It marks galleries as multi-image fade preview or single-image hover polish, then creates the soft image fade overlay on hover. |
| `snippets/new-product-card.liquid` | Compact reusable product card used by the eight-card slider section. It renders images, badges, title, subtitle, and price from Shopify data. |
| `src/scss/new-product-card.scss` | Source SCSS for the compact slider product card. |
| `sections/section-eight-card-slide.liquid` | Homepage slider section that renders `new-product-card` for selected products. |
| `src/scss/entry/section-eight-card-slide.scss` | Source SCSS for the eight-card slider section layout and card overrides. |
| `assets/section-eight-card-slide.autostyle.css` | Compiled/autostyle CSS for the slider section. |

Note: This documentation describes the latest local implementation on the product-card feature branch. It does not claim these changes are already published to the live Shopify theme.

Curated source folder for this portfolio PR:

```text
Shopify-Project/Sections-Library/Product-design/product-card-redesign-source/
```

## 5. Liquid Implementation Liquid 实现

中文：`Liquid` 负责读取 Shopify 后台里的产品数据，并把数据输出到 HTML 结构里。这里最重要的对象是 `product`，以及和产品链接有关的 `product.selected_or_first_available_variant`。

English: `Liquid` reads Shopify product data from the theme context and renders it into HTML. The most important object here is `product`, plus `product.selected_or_first_available_variant` for variant-aware product links.

Key examples:

- `product.title`: product title 产品标题
- `product.url`: product page URL 产品详情页链接
- `product.featured_image`: primary product image 主图
- `product.images[1]`: secondary image for hover 第二张 hover 图片
- `product.price`: current price 当前价格
- `product.compare_at_price`: compare-at price 原价/划线价
- `product.available`: product availability 是否可售
- `product.metafields.custom.card_subtitle`: optional custom subtitle 可选副标题

The main card snippet uses:

```liquid
assign variant_to_link = product.selected_or_first_available_variant
href="{{ variant_to_link.url }}"
```

中文：这样产品卡链接会优先指向 Shopify 当前可用或被选中的 variant，而不是写死到某个 URL。

English: This keeps the product card link connected to Shopify variant data instead of hardcoding a product URL.

## 6. CSS Implementation CSS 实现

中文：CSS 的主要任务是把产品卡变成稳定的、可复用的视觉组件。核心类名是 `unime-product-card` 和 `new-product-card`。

English: The CSS turns the product card into a stable, reusable visual component. The main class names are `unime-product-card` and `new-product-card`.

Important CSS concepts:

- `display: flex` and `flex-direction: column` separate the image area from the text area.
- `aspect-ratio: 1 / 1.08` keeps product images consistent on desktop.
- Mobile changes to `aspect-ratio: 1 / 1.03` to reduce vertical height.
- `object-fit: cover` fills the media area while keeping the image proportional.
- `padding-inline: 24px` gives title and price enough breathing room.
- The price container uses `padding-inline: 0` inside the already padded parent, which prevents double padding and keeps title and price aligned.

Example concept:

```css
product-card.unime-product-card .card-gallery {
  aspect-ratio: 1 / 1.08;
}

product-card.unime-product-card .card-gallery .product-media__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

## 7. JavaScript Implementation JavaScript 实现

中文：JavaScript 没有重写整个产品卡逻辑，而是在原有 product card component 上增强 hover 行为。

English: The JavaScript does not rebuild the whole product card. It enhances the existing product card component with hover image behavior.

Current behavior:

- If the product has more than one image, the gallery receives `data-fade-preview`.
- If the product has only one image, the gallery receives `data-single-image-hover`.
- Multi-image cards create an overlay image with class `unime-product-card__fade-preview-image`.
- The overlay fades in with `opacity`, instead of sliding the carousel.
- Single-image cards use CSS polish: subtle scale, brightness, saturation, and a light overlay.

中文：这解决了“hover 切图太快”的问题。现在多图片产品是缓慢渐变，不是横向滑动。

English: This fixes the abrupt hover switch. Multi-image products now crossfade gradually instead of sliding sideways.

## 8. Image Sizing and Aspect Ratio 图片尺寸与比例

中文：产品卡图片区域使用固定比例，而图片本身用 `object-fit: cover` 填充。这样每张卡片高度一致，产品网格不会因为图片尺寸不同而跳动。

English: The image area uses a fixed ratio, and the image uses `object-fit: cover`. This keeps product cards visually consistent even when source images have different dimensions.

Desktop:

- Collection product cards: `aspect-ratio: 1 / 1.08`
- Slider product cards: `aspect-ratio: 1 / 1.08`

Mobile:

- Product image areas become slightly shorter with `aspect-ratio: 1 / 1.03`.
- Text padding is reduced from `24px` to `20px`.
- Badge size and inset are reduced for smaller screens.

## 9. Hover Transition Details Hover 动效细节

中文：这次 hover 动效分成两种情况：

1. 多图片产品：第二张图片以 overlay 形式渐变出现。
2. 单图片产品：原图轻微放大并增加一点亮度和柔和光感。

English: The hover behavior has two paths:

1. Multi-image products: a second image fades in as an overlay.
2. Single-image products: the original image gets a subtle scale and brightness treatment.

CSS transition:

```css
transition:
  opacity 920ms cubic-bezier(0.22, 1, 0.36, 1),
  transform 920ms cubic-bezier(0.22, 1, 0.36, 1),
  filter 920ms ease;
```

中文：`920ms` 比常见的 200ms 到 400ms 更慢，适合美甲产品这种需要细看图片细节的场景。

English: `920ms` is slower than a typical 200ms to 400ms UI transition, which suits a nail product page where customers may inspect details.

## 10. Preserved Shopify Logic 保留的 Shopify 逻辑

中文：这次重点是前端样式和交互优化，不是重写 Shopify commerce logic。以下逻辑仍然来自 Shopify 数据或原主题组件：

- 产品标题来自 `product.title`
- 产品链接来自 `product.url` 或 `selected_or_first_available_variant.url`
- 产品价格来自 `product.price` 和 `product.compare_at_price`
- 售罄状态和 badge 通过 `unime-product-badges` 组件渲染
- 变体更新仍通过原有 product card JavaScript 更新 price 和 URL
- quick-add 相关变量和事件仍存在于原 product card component 中

English: This was a front-end styling and interaction update, not a rewrite of Shopify commerce logic. The following still come from Shopify data or existing theme components:

- Product title from `product.title`
- Product links from `product.url` or `selected_or_first_available_variant.url`
- Product price from `product.price` and `product.compare_at_price`
- Sold-out/new-arrival badges through the shared `unime-product-badges` snippet
- Variant updates still update price and URLs through the existing product card JavaScript
- Quick-add variables and component events still exist in the base product card component

Honest note:

中文：当前自定义卡片更重视干净的图片和文字布局，因此图片区域内没有把 quick-add 按钮作为视觉重点展示。不能说“重新实现了 quick-add”，更准确的说法是：这次没有破坏原产品卡组件的数据和事件基础，但视觉改版主要聚焦于 card layout、badge、price 和 hover media。

English: The customized card prioritizes clean image and text presentation, so quick-add is not presented as the main visual element in the image area. It would be inaccurate to say quick-add was rebuilt. A more accurate statement is that the redesign preserved the base product-card data/event foundation while focusing on layout, badge, price, and hover media behavior.

## 11. Reusable Learning Notes 可复用知识点

### Shopify Product Card Structure

中文：Shopify 产品卡通常不是单个文件完成的，而是由 snippet、block、CSS、JS 和 section 共同组成。

English: A Shopify product card is usually not a single file. It is composed from snippets, blocks, CSS, JavaScript, and the section that renders it.

### Liquid Product Object Basics

中文：不要把产品名、价格、图片 URL 写死。应该使用 `product.title`、`product.price`、`product.featured_image` 等 Shopify 对象。

English: Do not hardcode product names, prices, or image URLs. Use Shopify objects like `product.title`, `product.price`, and `product.featured_image`.

### Reusable Snippets

中文：`snippets/new-product-card.liquid` 是一个可复用产品卡组件，适合在 slider 或自定义 section 中重复调用。

English: `snippets/new-product-card.liquid` is a reusable product-card component that can be rendered repeatedly inside sliders or custom sections.

### Product Image Handling

中文：使用 Shopify 的 `image_url` 和 `image_tag` 可以生成响应式图片，并让浏览器选择合适尺寸。

English: Shopify's `image_url` and `image_tag` filters help generate responsive images so the browser can choose an appropriate size.

### `aspect-ratio`

中文：`aspect-ratio` 控制容器比例，让不同尺寸的图片显示在统一卡片结构里。

English: `aspect-ratio` controls the container shape, helping different source images fit into a consistent card layout.

### `object-fit`

中文：`object-fit: cover` 会让图片填满容器，但边缘可能会被裁切；适合产品图网格，但需要注意不要裁掉重要产品细节。

English: `object-fit: cover` fills the container while preserving image proportions. It works well for grids, but important product details can be cropped if the source image is not composed carefully.

### Hover Transition with Opacity and Scale

中文：使用 `opacity` 做渐变比直接切换图片更柔和。轻微 `scale` 可以增加互动感，但不应该太夸张。

English: Opacity-based transitions feel softer than instant image swaps. A slight scale adds interaction, but it should stay subtle.

### Scoped CSS Naming

中文：使用 `unime-product-card` 和 `new-product-card` 限定样式范围，避免影响主题中其他产品卡或组件。

English: Class names like `unime-product-card` and `new-product-card` scope the styling so it does not unexpectedly affect other theme components.

### Responsive Product Grid Behavior

中文：移动端需要减少 padding、缩小 badge、调整图片比例，否则卡片会过高或文字拥挤。

English: On mobile, padding, badge size, and image ratio need to be adjusted so cards do not become too tall or cramped.

### Why Separating Image and Text Improves UX

中文：图片区域负责吸引用户，文字区域负责帮助用户判断产品名称和价格。分区后，用户扫视产品列表会更轻松。

English: The image area attracts attention, while the text area supports product recognition and price comparison. Separating them makes browsing easier.

### What Should Not Be Hardcoded

中文：不要硬编码产品标题、价格、库存状态、售罄文字、图片 URL、variant URL 或 badge 文案。它们应该来自 Shopify 后台、theme settings、metafields 或 reusable snippets。

English: Do not hardcode product titles, prices, availability, sold-out text, image URLs, variant URLs, or badge labels. They should come from Shopify admin data, theme settings, metafields, or reusable snippets.

## 12. Before and After Screenshots 截图占位

Use optimized screenshots before publishing this case study.

```text
Before desktop:
Shopify-Project/Sections-Library/Product-design/screenshots/product-card-before-desktop.webp

After desktop:
Shopify-Project/Sections-Library/Product-design/screenshots/product-card-after-desktop.webp

After mobile:
Shopify-Project/Sections-Library/Product-design/screenshots/product-card-after-mobile.webp

Hover state:
Shopify-Project/Sections-Library/Product-design/screenshots/product-card-hover-fade.webp
```

中文建议：截图命名要短、清晰、全小写，用 `-` 分隔，并尽量压缩成 `.webp`。

English note: Use short lowercase filenames with hyphens, and optimize screenshots as `.webp` where possible.

## 13. Desktop and Mobile Behavior 桌面端与移动端

Desktop:

- Three-column collection grid can show consistent card height.
- Product image area has a tall editorial feel.
- Title and price start from the same visual left edge.
- Hover fade is available on pointer devices.

Mobile:

- Card image ratio is slightly shorter.
- Text padding is reduced.
- Badges become smaller.
- Motion can be disabled when `prefers-reduced-motion: reduce` is enabled.

## 14. Challenges Solved 解决的挑战

中文：

- 修复产品文字和价格贴边问题。
- 修复标题和价格起点不一致问题。
- 让 slider collection 的文字和价格重新可见。
- 把 hover 切图从快速滑动改为柔和渐变。
- 为没有第二张图的产品补上轻微 hover feedback。
- 保持 badge 和 price 逻辑来自 Shopify 数据。

English:

- Fixed cramped title and price spacing.
- Aligned title and price start positions.
- Restored visible text and price in the slider collection.
- Replaced abrupt hover image changes with a soft fade.
- Added subtle hover feedback for single-image products.
- Kept badges and price logic connected to Shopify data.

## 15. What I Learned 学到什么

中文：

- Shopify 产品卡通常由多个 theme 文件协同工作，不能只看一个 CSS 文件。
- `Liquid` 负责数据，CSS 负责布局和视觉，JavaScript 负责交互状态。
- 修改产品卡时要保护产品链接、价格、售罄状态、badge 和 variant 更新逻辑。
- `aspect-ratio` 和 `object-fit` 是产品网格稳定性的核心。
- 动效不只是“能动”，还要符合产品气质和用户浏览节奏。

English:

- Shopify product cards are built across multiple theme files, not just one CSS file.
- `Liquid` handles data, CSS handles layout and visual design, and JavaScript handles interaction state.
- Product-card changes must protect links, price, sold-out state, badges, and variant update behavior.
- `aspect-ratio` and `object-fit` are central to stable product grids.
- Animation should match the brand and browsing context, not just move for its own sake.

## 16. Interview Talking Points 面试表达

### Short English Summary

I redesigned the product card system for a Shopify theme by separating product media from product information, standardizing image ratios, aligning title and price spacing, and improving hover image transitions. The implementation uses Shopify `Liquid` product data for images, titles, prices, variant URLs, and badges, while CSS handles responsive layout, `aspect-ratio`, `object-fit`, and motion. I also adjusted JavaScript behavior so multi-image products use a soft fade preview instead of a fast slide, and single-image products still receive a subtle hover polish. The work demonstrates Shopify theme structure, reusable snippets, scoped CSS, responsive product-grid design, and careful preservation of existing product data behavior.

### Chinese Practice Version

我优化了 Shopify 主题里的产品卡片组件。主要问题是原来的标题和价格太靠近边缘，图片和文字区域不够清楚，而且 hover 换图太快。我通过 `Liquid` 保留 Shopify 产品数据，包括标题、价格、图片、variant 链接和 badge；通过 CSS 统一图片比例、文字内边距和响应式布局；通过 JavaScript 把多图片 hover 改成柔和渐变。这个项目展示了我对 Shopify theme 结构、可复用 snippet、响应式 CSS、产品网格 UX 和维护性的理解。

### Skills Demonstrated

- Shopify `Liquid` product object usage
- Reusable product-card snippet structure
- Responsive product grid styling
- `aspect-ratio` and `object-fit`
- Scoped CSS component naming
- Hover animation with opacity, transform, and filter
- Preserving existing commerce data logic while improving UI
- GitHub-ready technical documentation

## 17. Future Improvements 后续优化

中文：

- 增加正式 before/after 截图。
- 使用 Playwright 记录 hover 状态截图，作为作品集证据。
- 检查移动端两列或单列网格的最佳图片比例。
- 如果需要恢复 quick-add 的视觉入口，可以设计一个更轻量的按钮位置，而不是覆盖产品图片主体。
- 将 `unime-product-card` 的样式整理成更清晰的 source SCSS 和 compiled CSS 流程。

English:

- Add polished before/after screenshots.
- Use Playwright to capture hover-state evidence.
- Review the best image ratio for mobile one-column or two-column grids.
- If quick-add needs to be visually restored, design a lightweight button placement that does not cover the product image.
- Organize `unime-product-card` styling into a clearer source SCSS and compiled CSS workflow.

## 18. GitHub Publishing Checklist GitHub 发布检查

Before pushing this case study:

- [ ] No Shopify access tokens or private API keys.
- [ ] No customer data or private order data.
- [ ] No unnecessary full-theme duplicate files.
- [ ] No large uncompressed screenshots.
- [ ] Screenshots are named clearly and optimized.
- [ ] Documentation explains what was actually implemented.
- [ ] Git diff is reviewed before commit.

Suggested commit message:

```bash
git add Shopify-Project/Sections-Library/Product-design/product-card-redesign.md Shopify-Project/Sections-Library/Product-design/README.md
git commit -m "Document product card redesign portfolio case study"
```

Suggested push:

```bash
git push origin feature/product-card-test-v2
```

Important: Pushing this documentation branch to GitHub does not publish changes to the live Shopify store. Live Shopify changes require theme deployment or publishing through the Shopify workflow.
