# Usage / 使用方法

## Installation boundary / 安装边界

This is a multi-file Horizon-theme component, not a single standalone Section.
Install it only in a compatible development or unpublished theme and review every
integration point first.

这是一个跨文件的 Horizon Theme 组件，不是单独一个 Section。只能安装到兼容的开发主题
或未发布主题，并先检查所有集成位置。

1. Back up or branch the target theme.
   为目标主题创建安全分支或备份。
2. Compare the files under `source/` with the target theme.
   将 `source/` 文件与目标主题逐一比较。
3. Merge the Liquid and JavaScript integration changes; do not blindly overwrite
   target files such as `header-actions.liquid`, `cart-products.liquid`, or
   `component-cart-items.js`.
   合并 Liquid 与 JavaScript 集成点，不要直接覆盖目标主题同名文件。
4. Copy the two new assets and two new snippets when no conflicting versions exist.
   在不存在冲突版本时复制新增的两个 Asset 和两个 Snippet。
5. Merge only the relevant Cart Drawer setting groups from
   `source/config/cart-drawer-settings-schema.json`. Never replace a target theme's complete
   `settings_schema.json`.
   只合并配置文件中的 Cart Drawer 设置组，绝不能覆盖目标主题完整配置。
6. Confirm the referenced theme import aliases and dialog/cart primitives exist.
   确认主题已包含所引用的 import alias、Dialog 和 Cart 基础组件。

## Theme Editor setup / Theme Editor 设置

- Enable the cart drawer in the theme's cart behavior settings.
- Configure the shipping threshold amount and before/reached messages.
- Select progress, border, text, background, and glow colors.
- Choose manual recommendations and an optional fallback collection.
- Confirm the store currency and threshold amount use the same store money basis.

- 在主题购物车设置中启用 Cart Drawer。
- 设置免运费门槛与达标前/达标后文案。
- 设置进度、边框、文字、背景和发光颜色。
- 选择手动推荐商品和可选的后备 Collection。
- 确认门槛金额与商店货币口径一致。

Recommendation fill order is manual products first, then the fallback collection,
then other available products. Unavailable products and products already in the
cart are excluded.

推荐补位顺序为：手动商品、后备 Collection、其他有货商品；无货商品和购物车中已有商品
会被排除。

## Required validation / 必须验证

- Add a product and confirm the cart drawer opens only after success.
- Rapidly increase/decrease quantity and verify the latest Shopify result wins.
- Remove the final line and verify the native empty-cart state.
- Confirm header count, line totals, estimated total, currency, compare-at price,
  discounts, variant title, and image.
- Confirm checkout submits the native cart form and View Cart uses the theme route.
- Test recommendation products with one and multiple available variants.
- Test unavailable and already-added recommendations.
- Test overlay, Escape, close button, Tab order, focus return, and scroll lock.
- Test desktop, mobile, Theme Editor reloads, and reduced-motion mode.

- 加购后确认只有成功时才打开购物车。
- 快速增减数量，确认最终以最新 Shopify 响应为准。
- 删除最后一项，确认出现原生空购物车状态。
- 检查 Header 数量、行总价、预计总价、货币、划线价、折扣、规格和图片。
- 检查 Checkout 使用原生 Cart Form，View Cart 使用主题路由。
- 测试单规格和多规格推荐商品。
- 测试无货商品与已在购物车中的商品。
- 测试遮罩、Escape、关闭、Tab 顺序、焦点返回与滚动锁定。
- 测试桌面端、移动端、Theme Editor 重载和减少动态效果模式。

## Local tests / 本地测试

With existing dependencies already installed:

```sh
node --test tests/unime-cart-drawer.test.mjs
```

Run the repository's existing Theme Check and build commands without installing
new dependencies. A production build can rewrite generated assets, so use a clean
temporary copy when only validation—not generated-file changes—is authorized.

在已有依赖的前提下运行测试。生产构建可能重写生成文件；如果只被授权验证而不能修改生成
文件，应在干净的临时副本中运行。

## Removal / 移除

Reverse only the documented integration changes and remove only the four new
component files after confirming they are unused. Do not delete shared Horizon
cart or dialog primitives.

只反向移除明确记录的集成变更，并在确认未被引用后删除新增组件文件。不要删除 Horizon
共享 Cart 或 Dialog 基础文件。
