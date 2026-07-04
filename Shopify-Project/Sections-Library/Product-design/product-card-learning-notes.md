# Product Card Redesign Learning Notes

中文：这是一份简洁复习笔记，用来帮助我理解这次 Shopify 产品卡优化中用到的 HTML、Liquid、CSS/SCSS、JavaScript 和 UX 基础知识。

English: These are concise learning notes for reviewing the HTML, Liquid, CSS/SCSS, JavaScript, and UX concepts used in this Shopify product card redesign.

## 1. HTML Structure 页面结构

### What was used 用到了什么

- Product card wrapper 产品卡外层容器
- Image/media area 图片区域
- Title link 产品标题链接
- Price area 价格区域
- Badge area 标签区域

### Why 为什么这样做

中文：把图片、标题、价格、badge 分成清楚的区域，可以让卡片更容易维护，也让顾客浏览产品时更清楚。

English: Separating image, title, price, and badges makes the card easier to maintain and easier for customers to scan.

### Key idea 核心理解

```html
<div class="product-card">
  <div class="product-card__media">Image</div>
  <div class="product-card__details">
    <a>Product title</a>
    <div>Price</div>
  </div>
</div>
```

中文：真实 Shopify 代码会更复杂，但基础思路就是“图片区域 + 信息区域”。

English: Real Shopify theme code is more complex, but the basic idea is still "media area + information area".

## 2. Liquid Basics Shopify 数据

### What was used 用到了什么

- `product.title`: product name 产品名
- `product.url`: product page link 产品链接
- `product.featured_image`: main image 主图
- `product.images[1]`: second image 第二张图
- `product.price`: price 价格
- `product.compare_at_price`: original price / compare price 原价
- `product.available`: availability 是否有货
- `product.selected_or_first_available_variant`: selected or first available variant 当前或第一个可用变体
- `metafields`: custom product data 自定义产品信息

### Why 为什么这样做

中文：Shopify 商品信息应该来自后台数据，而不是写死在代码里。这样以后改产品名、价格、图片时，只需要在 Shopify 后台改，不需要改代码。

English: Product information should come from Shopify admin data, not hardcoded theme code. This allows product titles, prices, and images to be updated in Shopify without editing code.

### Key idea 核心理解

```liquid
<a href="{{ product.url }}">
  {{ product.title }}
</a>

{{ product.price | money }}
```

中文：`{{ }}` 是输出数据，`| money` 是 Shopify 的 filter，用来把数字价格格式化成货币。

English: `{{ }}` outputs data. `| money` is a Shopify filter that formats the price as currency.

## 3. CSS / SCSS Layout 样式布局

### What was used 用到了什么

- `display: flex`
- `flex-direction: column`
- `padding`
- `border-radius`
- `box-shadow`
- `aspect-ratio`
- `object-fit`
- `media query`
- scoped class names like `unime-product-card`

### Why 为什么这样做

中文：CSS 负责让产品卡看起来整齐、统一、适配不同屏幕。SCSS 是更适合维护的 CSS 写法，可以拆分和嵌套，但最终浏览器读取的是编译后的 CSS。

English: CSS controls layout, spacing, visual style, and responsive behavior. SCSS is a more maintainable way to write CSS, but browsers read the compiled CSS output.

### Key idea 核心理解

```css
.product-card {
  display: flex;
  flex-direction: column;
}
```

中文：这样产品卡会从上到下排列：上面是图片，下面是文字和价格。

English: This makes the card stack vertically: image on top, text and price below.

## 4. `aspect-ratio` 图片比例

### What was used 用到了什么

```css
.product-card__media {
  aspect-ratio: 1 / 1.08;
}
```

### Why 为什么这样做

中文：不同产品图片尺寸不一样，如果不固定图片区域比例，产品列表会高低不齐。`aspect-ratio` 可以让每张卡的图片区域保持一致。

English: Product images may have different source sizes. `aspect-ratio` keeps the media area consistent so the product grid looks stable.

### Interview sentence 面试表达

I used `aspect-ratio` to keep product image areas consistent across the collection grid, which prevents layout jumps caused by different image dimensions.

## 5. `object-fit` 图片填充

### What was used 用到了什么

```css
.product-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

### Why 为什么这样做

中文：`object-fit: cover` 让图片填满固定比例的容器，同时保持图片本身不变形。

English: `object-fit: cover` fills the fixed media container while keeping the image proportional.

### Important 注意

中文：`cover` 可能会裁切图片边缘，所以产品图拍摄和构图也很重要。

English: `cover` can crop image edges, so product image composition still matters.

## 6. Padding and Alignment 内边距与对齐

### What was used 用到了什么

```css
.product-card__details {
  padding: 20px 24px 24px;
}
```

### Why 为什么这样做

中文：标题和价格不能贴边。统一 padding 可以让卡片更高级，也让标题和价格从同一个位置开始。

English: Title and price should not touch the card edge. Consistent padding makes the card feel more polished and keeps title and price aligned.

### Key lesson 核心教训

中文：如果父元素已经有 padding，子元素不要再重复加同方向 padding，否则标题和价格会错位。

English: If the parent already has padding, avoid adding duplicate padding on child elements, or title and price can become misaligned.

## 7. Hover Transition 动效

### What was used 用到了什么

- `opacity`
- `transform: scale()`
- `filter: brightness()`
- `transition`
- `cubic-bezier`

### Why 为什么这样做

中文：产品卡 hover 不应该突然跳图。用 `opacity` 做淡入淡出，会比直接切换图片更柔和。轻微放大和变亮可以增加精致感，但不能太夸张。

English: Product hover should not switch images abruptly. An opacity fade feels smoother than an instant swap. Subtle scale and brightness add polish without distracting the customer.

### Key idea 核心理解

```css
.image {
  transition:
    opacity 920ms ease,
    transform 920ms ease,
    filter 920ms ease;
}
```

中文：`920ms` 代表动画时间更慢，更适合美甲这种需要看细节的产品。

English: `920ms` makes the transition slower, which fits nail products where customers inspect detail.

## 8. JavaScript Behavior JS 交互

### What was used 用到了什么

- `querySelector`
- `classList`
- `dataset`
- `addEventListener`
- `pointerenter`
- `pointerleave`
- dynamic image overlay 动态创建图片层

### Why 为什么这样做

中文：CSS 可以做 hover 样式，但如果要判断“这个产品有没有第二张图”，就需要 JavaScript 帮忙。JS 根据图片数量给卡片加不同状态。

English: CSS can style hover states, but JavaScript helps detect whether a product has a second image. JS then applies the correct behavior for each card.

### Current logic 当前逻辑

- 多图片产品：添加 `data-fade-preview`，hover 时显示第二张图 overlay。
- 单图片产品：添加 `data-single-image-hover`，hover 时轻微放大和变亮。

### Key idea 核心理解

```js
gallery.toggleAttribute('data-fade-preview', hasSecondImage);
gallery.toggleAttribute('data-single-image-hover', !hasSecondImage);
```

中文：这是一种“JS 判断状态，CSS 负责表现”的写法，比较清晰，也方便维护。

English: This is a clean pattern: JavaScript decides the state, and CSS handles the visual presentation.

## 9. Badges, Price, Sold Out 保留原有逻辑

### What was used 用到了什么

- shared badge snippet 共享 badge 组件
- Shopify price data Shopify 价格数据
- product availability 商品库存状态

### Why 为什么这样做

中文：产品卡改版时不能只看视觉效果，也要保护原有业务逻辑。比如 sold out、new arrival、sale price 都应该继续根据 Shopify 数据显示。

English: A product card redesign should not only improve visuals. It must preserve business logic such as sold-out state, new-arrival badges, and sale price display.

### Interview sentence 面试表达

I improved the card UI while keeping product data dynamic, so badges, prices, sold-out states, and product links still come from Shopify rather than hardcoded content.

## 10. Responsive Design 响应式

### What was used 用到了什么

```css
@media screen and (max-width: 749px) {
  .product-card__details {
    padding: 16px 20px 20px;
  }
}
```

### Why 为什么这样做

中文：手机屏幕更窄，桌面端的 padding、字号和图片比例不一定合适，所以需要单独调整。

English: Mobile screens are narrower, so desktop padding, type size, and image ratio may need adjustment.

## 11. Scoped CSS 命名范围

### What was used 用到了什么

- `unime-product-card`
- `new-product-card`
- `new-product-card__image`
- `new-product-card-ifo`

### Why 为什么这样做

中文：Shopify 主题里很多地方可能都叫 `product-card`。加上自己的命名范围，可以避免样式影响其他页面或主题组件。

English: Shopify themes may use `product-card` in many places. Custom scoped classes help avoid accidentally affecting unrelated components.

## 12. What I Should Remember 我需要记住什么

中文复习版：

1. `Liquid` 负责从 Shopify 读取产品数据。
2. HTML 负责结构：图片、标题、价格、badge。
3. CSS/SCSS 负责视觉：比例、间距、字体、颜色、响应式。
4. JavaScript 负责交互状态：判断多图/单图，控制 hover 效果。
5. 产品卡不能硬编码产品名、价格、图片和库存状态。
6. `aspect-ratio` 让产品网格稳定。
7. `object-fit: cover` 让图片填满容器但不变形。
8. `opacity` fade 比直接切图更柔和。
9. scoped class names 可以减少样式冲突。
10. 改 UI 时要保护 Shopify 原有数据逻辑。

English review version:

1. `Liquid` reads product data from Shopify.
2. HTML defines the structure: image, title, price, and badges.
3. CSS/SCSS controls visuals: ratio, spacing, typography, colors, and responsive behavior.
4. JavaScript controls interaction state: multi-image or single-image hover behavior.
5. Product names, prices, images, and availability should not be hardcoded.
6. `aspect-ratio` keeps product grids stable.
7. `object-fit: cover` fills the image container without distortion.
8. Opacity fade feels softer than instant image switching.
9. Scoped class names reduce CSS conflicts.
10. UI changes should preserve Shopify's existing product data logic.

## 13. Simple Interview Answer 简短面试回答

English:

I redesigned a Shopify product card component by separating the image area from the product information area, aligning title and price spacing, and improving hover interactions. I used Shopify `Liquid` to keep product data dynamic, CSS/SCSS for responsive layout and image styling, and JavaScript to detect whether a product has multiple images. Multi-image products now use a soft fade transition, while single-image products get a subtle brightness and scale effect. The goal was to improve UX without hardcoding product data or breaking existing Shopify logic.

中文：

我优化了 Shopify 的产品卡组件，把图片区域和文字价格区域分开，统一了标题和价格的对齐，并改进了 hover 效果。我用 `Liquid` 保持产品数据动态读取，用 CSS/SCSS 做响应式布局、图片比例和视觉样式，用 JavaScript 判断产品是多图还是单图。多图产品使用柔和渐变切换，单图产品使用轻微放大和提亮。目标是在不硬编码产品数据、不破坏 Shopify 原有逻辑的前提下提升用户体验。
