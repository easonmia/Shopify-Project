# Cart Drawer Design QA / 购物车侧边栏设计 QA

## Local evidence / 本地证据

The included screenshots were produced from local browser fixtures for focused
visual review. They do not prove a Shopify theme upload or live-storefront result.

以下截图来自本地浏览器夹具，用于定向视觉检查；它们不代表已上传 Shopify Theme，也不
代表线上店铺结果。

- `previews/cart-header-matched-background.png`
  - Header title area matches the drawer background.
  - “Your Cart” is retained without the item-count suffix.
- `previews/cart-product-drawer-desktop.png`
  - Desktop recommendation product drawer with variant selection.
- `previews/cart-product-drawer-mobile.png`
  - Mobile product drawer layout and reachable add-to-cart action.
- `previews/cart-recommendations-bottom-peek.png`
  - “You may also love” remains visible near the lower drawer area.
- `previews/cart-threshold-glow-strong-comparison.png`
  - Reached-state rose-gold glow comparison.

## Locally reviewed surfaces / 本地已检查范围

- Drawer title, close button, background continuity, and burgundy separators.
- Product image, title, variant details, quantity controls, line price, and remove action.
- Threshold before/reached states, progress, persistent glow, and reduced-motion fallback.
- Estimated total, checkout, continue shopping, and recommendation cards.
- Recommendation product drawer at desktop and mobile fixture sizes.

- 标题、关闭按钮、背景连续性与酒红分隔线。
- 商品图片、标题、规格、数量、行价格与删除操作。
- 门槛未达标/达标状态、进度、持续发光和减少动态效果降级。
- 预计总价、结账、继续购物与推荐卡片。
- 桌面端和移动端的推荐商品选择侧边栏。

## Shopify manual QA still required / 仍需 Shopify 人工 QA

- Successful add opens the drawer with real Shopify cart data.
- Rapid quantity changes, remove, empty cart, and header count.
- Discounts, compare-at prices, multiple currencies, sold-out variants, and inventory changes.
- Checkout and cart links without completing or fabricating payment.
- Keyboard focus, focus return, screen reader, scroll lock, overlay, and Escape.
- Theme Editor reloads and desktop/mobile storefront layouts.
- Persistent glow while reached and slow exit when falling below the threshold.

## Result / 结果

Local targeted fixture review is suitable as development evidence. Shopify
unpublished-theme manual validation, GIF capture, and a safe Preview URL remain
pending; no live-storefront claim is made.

本地定向夹具检查可作为开发证据。未发布 Shopify Theme 的人工验证、GIF 和安全 Preview
URL 仍待补充；本文不宣称线上店铺已经验证。
