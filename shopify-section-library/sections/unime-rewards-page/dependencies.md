# Unime Rewards Page Dependencies / 依赖说明

## Required Theme Files / 必需主题文件

- Seven `sections/unime-club-*.liquid` files / 七个 Section 文件
- `templates/page.unime-club.json`
- `.shopifyignore` exception for `templates/page.unime-club.json` when the repository excludes JSON templates / 仓库排除 JSON 模板时需要添加例外

## Optional Theme File / 可选主题文件

- `assets/unime-club-lace-ornament.png`: optional decorative image for the final CTA / Final CTA 可选蕾丝装饰

The lace can be replaced through the Theme Editor image picker. / 蕾丝素材可以通过 Theme Editor 图片选择器替换。

## Shopify Dependencies / Shopify 依赖

- Shopify Online Store 2.0 JSON page templates
- Section schema, presets, settings, and blocks
- Shopify image picker plus `image_url` and `image_tag`
- Shopify Customer Accounts routes:
  - `routes.storefront_login_url`
  - `routes.account_url`
- A Shopify Page assigned to the `page.unime-club` template
- Optional confirmed LoyaltyLion destinations for View Points and Referral CTAs

中文：依赖 Online Store 2.0 页面模板、Section Schema、Shopify 图片处理、客户账户路由，以及一个已分配 `page.unime-club` 模板的 Shopify Page。查看积分和推荐 CTA 可以在确认后使用 LoyaltyLion 地址。

## CSS and Browser Dependencies / CSS 与浏览器依赖

- CSS Grid and Flexbox
- CSS custom properties
- Media queries
- Pseudo-element gradients
- `:focus-visible`
- Native `<details>` and `<summary>`

No third-party CSS library is required. All component CSS is embedded in scoped `{% stylesheet %}` blocks. / 不依赖第三方 CSS 库，全部组件样式位于局部 `{% stylesheet %}` 中。

## JavaScript Dependencies / JavaScript 依赖

None. There is no custom JavaScript file or third-party runtime. / 无。没有自定义 JavaScript 文件或第三方运行库。

## Fonts / 字体

The design uses existing theme/editorial fallbacks including Playfair Display and Pinyon Script where available. Confirm the storefront actually loads the intended font files or provide licensed theme font assets before making a pixel-perfect typography claim. / 设计会优先使用现有主题中的 Playfair Display 和 Pinyon Script 回退。宣称像素级一致前，应确认店铺真正加载了对应字体，或提供获得授权的主题字体素材。

## Not Included / 不包含

- LoyaltyLion SDK installation or app blocks / LoyaltyLion SDK 或 App Blocks 安装
- Live points, tier, balance, redemption, or referral-code queries / 实时积分、等级、余额、兑换或推荐码查询
- Customer-specific mock data / 客户专属模拟数据
- Shopify Admin loyalty configuration / Shopify 后台 Loyalty 配置
- Theme upload or publication / Theme 上传或发布
- Live storefront changes / 线上店铺修改
- Merchant photography / 商家产品摄影

## Required Media / 必需素材

- Hero desktop/mobile photography: **Required for full reference fidelity / 完整还原参考图时需要**
- Three benefit images: **Required for full reference fidelity / 完整还原时需要**
- Referral desktop/mobile photography: **Required for full reference fidelity / 完整还原时需要**
- Meaningful alt text for informative media / 信息类图片需要替代文本

Blank image settings remain supported and render no broken placeholder. / 支持不上传图片，并且不会渲染破图占位。
