# Dependencies / 依赖

## Required theme capabilities / 必需主题能力

- Shopify Horizon-compatible cart drawer markup and section rendering.
- Theme components and import aliases used by `cart-drawer.js`,
  `component-cart-items.js`, and `unime-cart-product-drawer.js`.
- Native product-form add-to-cart behavior and the shared `cart:update` event.
- Native dialog behavior for focus handling, Escape, overlay close, and scroll lock.
- Shopify routes and Cart Ajax endpoints, including `/cart/add` and `/cart/change.js`.
- Section Rendering API responses for cart and header synchronization.

- 兼容 Shopify Horizon 的 Cart Drawer 与 Section Rendering 结构。
- JavaScript 文件引用的主题组件与 import alias。
- 原生 Product Form 加购流程和共享 `cart:update` 事件。
- 原生 Dialog 的焦点、Escape、遮罩关闭与滚动锁定。
- Shopify 路由和 Cart Ajax 接口。
- 用于 Cart 与 Header 同步的 Section Rendering API 响应。

## Browser APIs / 浏览器 API

- Custom Elements
- `fetch`
- `AbortController`
- DOM events and `CustomEvent`
- `matchMedia('(prefers-reduced-motion: reduce)')`

## Shopify data / Shopify 数据

- `cart`, line items, cart currency formatting, variant availability, product media,
  selected options, compare-at prices, discounts, and theme settings.
- Recommendation fallback reads products from merchant-selected settings and
  collections; it does not use customer or payment data.

- 使用 Cart、行项目、货币格式、Variant 库存、商品媒体、选项、划线价、折扣与主题设置。
- 推荐补位只读取商家选择的商品和 Collection，不读取客户或支付数据。

## External packages / 外部包

No new runtime dependency or third-party cart service is introduced by this
component. It depends on the target theme's existing JavaScript architecture and
Shopify storefront APIs.

本组件不引入新的运行时依赖或第三方购物车服务；它依赖目标主题现有 JavaScript 架构和
Shopify Storefront API。

## Not included / 不包含

- Shopify CLI installation or login
- A development theme or Preview URL
- Shipping-rate calculation or checkout customization
- Discount creation, payment logic, customer data, or app credentials
- Theme upload, publishing, or live-storefront changes

- 不包含 Shopify CLI 安装或登录
- 不包含开发主题或 Preview URL
- 不包含运费计算或 Checkout 定制
- 不包含折扣创建、支付逻辑、客户数据或 App 凭据
- 不包含 Theme 上传、发布或线上店铺修改
