# Engineering Notes / 工程笔记

## State ownership / 状态归属

Shopify remains the source of truth. The component does not calculate a replacement
subtotal or assume that a Cart Ajax request succeeded. Quantity UI is temporary;
the rendered Shopify response becomes authoritative.

Shopify 始终是购物车权威数据源。组件不会自行伪造 Subtotal，也不会假设 Ajax 必然成功。
数量控件只是临时交互状态，最终以 Shopify 返回并渲染的结果为准。

## Interaction model / 交互模型

- Cart drawer: native dialog lifecycle, open after successful add, close through
  explicit controls, overlay, or Escape.
- Product drawer: closes the cart first, opens the recommendation product view,
  tracks the selected available variant, then restores/opens cart after successful add.
- Quantity requests: a short debounce reduces visible lag, and controls are disabled
  while a request is active. The implementation does not add a separate response
  sequence token or request cancellation layer.
- Threshold: progress is derived from the cart total and merchant threshold. The
  reached glow persists while the requirement remains satisfied and transitions
  out when it is no longer satisfied.

- 购物车侧边栏沿用原生 Dialog 生命周期，只在成功加购后打开。
- 产品选择侧边栏先收起购物车，再显示推荐商品规格；成功加购后恢复购物车。
- 数量请求使用短防抖降低卡顿，并在请求期间禁用控件；当前没有额外的响应序号或请求取消层。
- 门槛进度由 Cart Total 和商家设置计算；达标期间持续发光，不达标后退出。

## Recommendation fill / 推荐补位

The rendered list prefers explicitly configured recommendations, then the fallback
collection, then other available products. It filters unavailable products,
duplicates, and products already present in the cart before limiting the slots.

渲染顺序优先使用明确配置的商品，其次为后备 Collection，最后为其他有货商品；在限制
展示数量前先过滤无货、重复和已在购物车中的商品。

## Common bugs / 常见 Bug

- **Blank product dialog / 空白选择框**: the product drawer host rendered without
  product markup or the JavaScript asset did not load. Confirm both
  `unime-cart-recommendations.liquid` and `unime-cart-product-drawer.js` integrations.
- **Stale total after rapid clicks / 快速点击后总价过期**: check that the current
  `component-cart-items.js` stale-response guard and requested sections are intact.
- **Header color regression / Header 颜色回归**: avoid unscoped header or icon CSS;
  cart styling must remain inside its component selectors.
- **Recommendation gaps / 推荐空位**: verify availability filtering, exclusion of
  cart products, fallback collection, and remaining-product fallback order.
- **Glow not visible / 发光不可见**: verify threshold is reached, glow color/opacity
  settings are not transparent, and reduced-motion is not active.
- **Duplicate listeners / 重复事件**: confirm component lifecycle cleanup remains
  paired with listener registration after Theme Editor section reloads.
- **Wrong total / 总价不正确**: never replace `cart.total_price` with a client-side
  multiplication; discounts and Shopify price rules must stay authoritative.

## Review notes / Review 记录

- Cart-related styling is scoped; no intentional Footer, Product Card, payment, or
  checkout-logic redesign is included.
- Header integration is limited to cart drawer markup/assets and cart-count behavior.
- Estimated total uses Shopify-rendered cart data.
- Checkout remains a native cart-form submission.
- No new dependency, secret, customer-data path, or Shopify deployment is required.

## Known limitations / 已知限制

- Local fixtures cannot prove Shopify Admin configuration, live inventory changes,
  discount combinations, or checkout completion.
- The recommendation query is Liquid-rendered and bounded by the theme's available
  product sources; it is not a personalized recommendation service.
- A final rapid double-click test on recommendation `Choose` controls should be
  repeated against real Shopify response timing.
- Quantity controls rely on debounce plus in-flight disabling rather than explicit
  request cancellation; rapid keyboard/pointer input needs real-network manual testing.
- Theme Editor section reload behavior and screen-reader announcements require an
  unpublished-theme manual pass.

## Next optimizations / 下次优化

- Add browser-level tests against an unpublished development theme.
- Add explicit request cancellation/locking for rapid repeated recommendation opens.
- Add live-region status copy for long-running cart requests if user testing shows a need.
- Measure Cart Ajax timings and tune optimistic feedback using real mobile network profiles.
- Capture a single portfolio GIF covering add, quantity, remove, threshold, and variant handoff.

- 在未发布开发主题中加入浏览器级测试。
- 为快速重复打开推荐商品增加更明确的请求锁或取消机制。
- 如用户测试需要，为较慢请求增加 Live Region 状态文案。
- 使用真实移动网络数据测量 Cart Ajax 并优化即时反馈。
- 录制覆盖加购、数量、删除、门槛和规格切换的 Portfolio GIF。
