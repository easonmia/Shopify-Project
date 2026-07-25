# Unime Cart Drawer / Unime 购物车侧边栏

## Status / 状态

- Reusable source package and bilingual documentation are included.
  已包含可复用源码包与中英文文档。
- Targeted automated tests and local browser fixtures cover the main states.
  定向自动化测试和本地浏览器夹具覆盖了主要状态。
- This package has not been uploaded or published to Shopify by this workflow.
  本流程没有上传或发布任何 Shopify Theme。
- A final unpublished-theme desktop/mobile pass is still required before merge.
  合并前仍需在未发布主题中完成桌面端和移动端人工验证。

## Customer request / 客户需求表达

Create a refined, responsive cart drawer that preserves Shopify's native cart
data, opens after a successful add-to-cart action, supports smooth quantity
updates, shows a configurable free-shipping progress state with a persistent
rose-gold glow when reached, and keeps in-stock product recommendations visible.

创建精致、响应式的购物车侧边栏：使用 Shopify 原生购物车数据；成功加购后自动打开；
流畅更新数量；展示可配置的免运费进度，并在达标后持续显示玫瑰金发光效果；同时补足有货的
推荐商品。

## Feature summary / 功能概览

- AJAX add, quantity change, removal, empty-cart state, and cart-count sync.
  AJAX 加购、数量增减、删除、空购物车状态与 Header 数量同步。
- Shopify-returned line prices and `cart.total_price` drive the totals.
  行项目价格与总价均由 Shopify 返回的数据驱动。
- Configurable threshold messages, amount, colors, progress display, and reached-state glow.
  可配置免运费文案、门槛、颜色、进度显示与达标发光效果。
- Simplified total area with native checkout submission and continue-shopping action.
  精简总价区域，保留原生结账提交和继续购物。
- Available recommendations fill open slots; products already in the cart are excluded.
  推荐位会用有货商品补齐，并排除购物车中已有商品。
- A product-selection drawer handles option selection before adding a recommendation.
  推荐商品通过独立选择侧边栏完成规格选择后再加购。
- Overlay, Escape, focus handling, scroll lock, mobile layout, and reduced-motion support.
  支持遮罩、Escape、焦点管理、滚动锁定、移动端布局与减少动态效果设置。

## Architecture / 架构

### Liquid objects / Liquid 对象

- `cart`, `cart.items`, `cart.item_count`, `cart.total_price`
- `line_item`, including variant, image, price, quantity, options, and discounts
- `product`, `product.variants`, `product.selected_or_first_available_variant`
- `collections`, `settings`, `routes`, `section`, and `block`

Liquid renders the initial cart state and recommendation/product-selection markup.
Client-side updates then replace or morph the Shopify-rendered sections returned by
Cart Ajax requests.

Liquid 负责输出初始购物车、推荐商品和规格选择结构。后续客户端更新使用 Cart Ajax
返回的 Shopify Section HTML 进行替换或局部 morph。

### Cart Ajax workflow / Cart Ajax 工作流程

1. A product form submits through the theme's native `/cart/add` flow.
2. A successful `cart:update` event opens or refreshes the cart drawer.
3. Quantity and remove controls call `/cart/change.js` with requested sections.
4. Shopify returns authoritative cart JSON and rendered section HTML.
5. The cart items, total, empty state, and header cart count synchronize from that response.
6. Errors restore controls and surface the theme's cart error message without inventing a result.

1. 商品表单通过主题原生 `/cart/add` 流程提交。
2. 成功的 `cart:update` 事件打开或刷新购物车侧边栏。
3. 数量和删除操作调用 `/cart/change.js` 并请求所需 Sections。
4. Shopify 返回权威 Cart JSON 与 Section HTML。
5. 商品、总价、空状态和 Header 数量依据响应同步。
6. 失败时恢复控件并显示主题错误，不伪造购物车结果。

### CSS structure / CSS 结构

`unime-cart-drawer.css` uses `.unime-*` component classes and cart drawer
descendants to scope the visual layer. It contains desktop/mobile layout, burgundy
separators, recommendation cards, the product-selection drawer, threshold progress,
rose-gold reached-state animation, and `prefers-reduced-motion` fallbacks.

`unime-cart-drawer.css` 使用 `.unime-*` 组件类和购物车后代选择器控制范围，包含桌面/
移动端布局、酒红分隔线、推荐卡片、规格选择侧边栏、免运费进度、玫瑰金达标动画，以及
`prefers-reduced-motion` 降级处理。

### JavaScript events and state / JavaScript 事件与状态

- `cart:update` is the shared synchronization event used by the theme.
- `cart-drawer.js` coordinates drawer opening and cart refresh behavior.
- `component-cart-items.js` debounces quantity changes, disables controls while a
  Cart Ajax request is active, and applies Shopify-rendered responses.
- `unime-cart-product-drawer.js` controls recommendation option selection, add
  state, errors, image/price updates, focus, and drawer handoff.
- Native dialog primitives retain overlay close, Escape, focus return, and scroll lock.

## Source map / 源文件清单

| Library source | Purpose / 用途 |
|---|---|
| `source/assets/unime-cart-drawer.css` | Cart Drawer and product drawer presentation / 视觉样式 |
| `source/assets/unime-cart-product-drawer.js` | Recommendation variant selection / 推荐规格选择 |
| `source/assets/cart-drawer.js` | Cart drawer orchestration / 购物车侧边栏协调 |
| `source/assets/component-cart-items.js` | Quantity/remove Ajax updates / 数量与删除 Ajax |
| `source/snippets/cart-products.liquid` | Line items and product drawer host / 商品行与选择面板 |
| `source/snippets/cart-summary.liquid` | Authoritative total and checkout UI / 总价与结账 |
| `source/snippets/header-actions.liquid` | Header cart drawer integration / Header 集成 |
| `source/snippets/unime-cart-threshold.liquid` | Shipping threshold state / 免运费进度 |
| `source/snippets/unime-cart-recommendations.liquid` | Available recommendation fill / 有货推荐补位 |
| `source/config/cart-drawer-settings-schema.json` | Cart-only reference settings / 仅 Cart 设置参考 |
| `source/tests/` | Node tests and local browser fixtures / 测试与浏览器夹具 |

## Accessibility / 无障碍

- Dialog semantics and native focus trapping/return are preserved.
- Escape, overlay, and close buttons dismiss the active drawer.
- Controls expose usable labels and disabled/busy states.
- Scroll is locked while a drawer is active.
- Motion-heavy effects are disabled or simplified for `prefers-reduced-motion`.
- Final keyboard and screen-reader checks must still be repeated in a Shopify preview.

保留 Dialog 语义、焦点限制与焦点返回；支持 Escape、遮罩和关闭按钮；按钮具有可理解的
标签及禁用/忙碌状态；打开时锁定页面滚动；对减少动态效果偏好提供降级。仍需在 Shopify
预览中复测键盘和读屏流程。

## Reusable value / 可复用点

- Shopify-authoritative Ajax cart state rather than duplicated client totals.
- A reusable threshold state with configurable messaging and accessible motion fallback.
- Recommendation slot filling that filters unavailable and already-added products.
- A drawer-to-drawer product option flow that avoids an empty generic modal.
- Scoped styling suitable for adaptation to other Horizon-based storefronts.

## CV bullet / 简历英文 Bullet Point

> Built an accessible Shopify Liquid cart drawer with authoritative Cart Ajax
> synchronization, debounced quantity updates, configurable shipping-threshold
> motion, in-stock recommendations, responsive variant selection, and reusable
> bilingual component documentation.

## Evidence and remaining assets / 证据与待补素材

Included local evidence:

- `previews/cart-header-matched-background.png`
- `previews/cart-product-drawer-desktop.png`
- `previews/cart-product-drawer-mobile.png`
- `previews/cart-recommendations-bottom-peek.png`
- `previews/cart-threshold-glow-strong-comparison.png`

Still required before portfolio-ready status:

- Desktop and mobile screenshots from an unpublished Shopify theme.
- A GIF showing open, quantity update, removal, and drawer handoff.
- A GIF showing the reached glow persisting and slowly leaving when no longer reached.
- Theme Editor settings screenshot.
- Safe unpublished-theme Preview URL.

详细安装、依赖、常见问题与后续优化分别见 `usage.md`、`dependencies.md` 和 `notes.md`。
