# Product Design Section Library

中文：这个文件夹用于整理 Unime Nails Shopify 项目中和产品展示、产品卡片、产品列表 UX 相关的作品集文档和学习笔记。

English: This folder collects portfolio documentation and learning notes for product presentation, product cards, and product-list UX in the Unime Nails Shopify project.

## Contents 内容

| File 文件 | Description 说明 |
| --- | --- |
| `product-card-redesign.md` | Bilingual case study and learning note for the product card redesign mini project. |
| `product-card-learning-notes.md` | Beginner-friendly bilingual notes for HTML, Liquid, CSS/SCSS, JavaScript, and UX concepts. |
| `product-card-redesign-source/` | Curated source files copied from the working Shopify theme branch for portfolio review. |
| `screenshots/` | Suggested folder for optimized before/after screenshots. Create it when screenshots are ready. |

## Related Shopify Theme Files 相关 Shopify 主题文件

The product card redesign is connected to these theme files. In this portfolio branch, curated copies live under `product-card-redesign-source/` so the PR does not overwrite the root Shopify theme files:

- `product-card-redesign-source/snippets/product-card.liquid`
- `product-card-redesign-source/blocks/_product-card-gallery.liquid`
- `product-card-redesign-source/assets/unime-product-card.autostyle.css`
- `product-card-redesign-source/assets/product-card.js`
- `product-card-redesign-source/snippets/new-product-card.liquid`
- `product-card-redesign-source/src/scss/new-product-card.scss`
- `product-card-redesign-source/sections/section-eight-card-slide.liquid`
- `product-card-redesign-source/src/scss/entry/section-eight-card-slide.scss`
- `product-card-redesign-source/assets/section-eight-card-slide.autostyle.css`

中文：这些文件分别负责 Shopify 数据输出、产品图片区域、产品卡样式、hover 交互、首页 slider 产品卡，以及 slider section 的布局。

English: These files handle Shopify data output, product media, product-card styling, hover behavior, homepage slider cards, and slider section layout.

## How To Use This Folder 如何使用

中文：

1. 先阅读 `product-card-redesign.md`，理解项目问题、实现方式和面试表达。
2. 如果要发布到 GitHub，补充 before/after 截图到 `screenshots/`。
3. 查看 `product-card-redesign-source/`，了解这次 mini project 涉及的必要 source files。
4. 提交文档时优先提交作品集相关文件，不要无意识提交整个主题备份或无关大文件。
5. 如果后续继续优化产品卡，把新的设计决策追加到 case study 的 Future Improvements 或 Challenges Solved 部分。

English:

1. Start with `product-card-redesign.md` to understand the problem, implementation, and interview story.
2. Add before/after screenshots to `screenshots/` before publishing the case study.
3. Review `product-card-redesign-source/` to understand the necessary source files involved in this mini project.
4. When committing documentation, prefer curated portfolio files instead of unrelated full-theme backups or large assets.
5. If the product card is improved later, update the case study sections for decisions, challenges, and future improvements.

## How To Test The Product Card 如何测试

Recommended local checks:

```bash
git diff --check
node --experimental-default-type=module --check assets/product-card.js
npm run build:development
```

Manual browser checks:

- Open `/collections/all`.
- Confirm product title and price start from the same left edge.
- Hover a product with multiple images and confirm it fades gradually.
- Hover a product with only one image and confirm it has subtle brightness/scale feedback.
- Check sold-out and new-arrival badges.
- Check sale price and compare-at price display.
- Test desktop and mobile widths.

中文：如果本地没有 Shopify CLI 或依赖环境不完整，至少要做 `git diff --check` 和浏览器手动检查。

English: If Shopify CLI or local dependencies are unavailable, at minimum run `git diff --check` and complete a manual browser QA pass.

## Notes For Future AI Agents / Developers

中文：

- 不要把产品标题、价格、库存状态、图片 URL 或 badge 文案写死在文档或主题代码里。
- 修改产品卡时，先确认是 collection grid 的 `product-card`，还是 slider 使用的 `new-product-card`。
- hover 多图效果当前目标是“缓慢渐变”，不是横向滑动。
- 单图产品也需要 hover feedback，当前做法是轻微放大和光亮感。
- quick-add 不应被夸大为本次重建功能。本次重点是产品卡布局、图片、文字、价格、badge 和 hover 体验。
- GitHub 发布应保持 curated portfolio 结构，避免提交无关 theme 文件或未压缩大图。
- 这个 portfolio 分支只保存 source copies；真正运行的 Shopify theme 文件仍然在主题工作树中维护。

English:

- Do not hardcode product titles, prices, availability, image URLs, or badge labels.
- Before editing product cards, confirm whether the target is the collection-grid `product-card` or the slider `new-product-card`.
- The current multi-image hover goal is a slow crossfade, not a horizontal slide.
- Single-image products should still have hover feedback through subtle scale and brightness.
- Do not overstate quick-add as a rebuilt feature. This project focuses on card layout, media, text, price, badges, and hover UX.
- GitHub publishing should stay curated and portfolio-focused, without unrelated theme files or uncompressed large images.
- This portfolio branch stores source copies only; the runtime Shopify theme files are still maintained in the theme working tree.
