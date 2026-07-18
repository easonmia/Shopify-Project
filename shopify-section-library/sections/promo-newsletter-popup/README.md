# Promo Newsletter Popup / 订阅优惠弹窗

## Status / 状态

Reusable source added and locally validated. Local design and implementation preview images are included; they are not evidence of a live Shopify deployment. / 可复用源码已整理并通过本地验证，已加入本地设计与实现效果图；这些图片不代表 Shopify 线上部署。

- Design overview / 设计总览：`previews/promo-popup-design-overview.png`
- Desktop local preview / 桌面端本地效果图：`previews/promo-popup-desktop.png`
- Mobile local preview / 手机端本地效果图：`previews/promo-popup-mobile.png`
- Teaser local preview / Teaser 本地效果图：`previews/promo-popup-teaser-card.png`
- Interaction GIF / 交互 GIF：**Image required / 待上传**
- Preview URL / 预览链接：Not provided / 未提供

## Preview Images / 效果图片

### Desktop / 桌面端

![Promo newsletter popup desktop local preview](previews/promo-popup-desktop.png)

### Mobile / 手机端

![Promo newsletter popup mobile local preview](previews/promo-popup-mobile.png)

### Floating Teaser / 浮动 Teaser

![Promo newsletter popup teaser card local preview](previews/promo-popup-teaser-card.png)

### Design Overview / 设计总览

![Promo newsletter popup design overview](previews/promo-popup-design-overview.png)

## Purpose / 功能

Displays a homepage newsletter promotion as an accessible modal, then provides a floating teaser after dismissal. It collects marketing consent through Shopify's native customer form and never sends email or generates discounts in theme code. / 在首页显示可访问的订阅优惠弹窗，关闭后显示浮动 teaser。通过 Shopify 原生客户表单收集营销订阅，不在主题代码中发送邮件或生成折扣。

## Client Wording / 客户可能怎么说

- “Can visitors enter their email to receive 10% off?” / “可以让访客输入邮箱领取 10% 折扣吗？”
- “After closing the popup, keep a small offer card in the corner.” / “关闭弹窗后，在角落保留一个小优惠卡。”
- “I need editable images, text, colors, delay, frequency, and left/right teaser placement.” / “图片、文字、颜色、延迟、频率和 teaser 左右位置都要能自定义。”

## Source Files / 源码文件

- Theme `Section`: `sections/unime-promo-popup.liquid`
- Theme `Asset`: `assets/unime-promo-popup.css`
- Theme `Asset`: `assets/unime-promo-popup.js`
- Library copies / Library 副本：`source/`

The original theme files remain in place. / 原始主题文件保留在原位置，没有移动或删除。

## Installation / 安装

1. Copy the three files from `source/` into the matching `sections/` and `assets/` theme folders.
2. Open the homepage in Shopify `Theme Editor`.
3. Add **Unime promo popup** and configure the campaign.
4. Test on an unpublished theme before any live-store decision.

中文：

1. 将 `source/` 内三个文件复制到主题对应的 `sections/` 和 `assets/` 目录。
2. 在 Shopify `Theme Editor` 中打开首页。
3. 添加 **Unime promo popup** 并配置活动。
4. 上线前仅在未发布主题中测试。

## Theme Editor / 主题编辑器

The `Schema` exposes `Settings` for enable/disable, `campaign_key`, display delay, dismissal frequency, backdrop close, maximum width, images, copy, consent note, native success/error messages, optional shared discount display, teaser position, and colors. / `Schema` 提供启用开关、`campaign_key`、显示延迟、关闭频率、背景关闭、最大宽度、图片、文案、订阅说明、原生成功/错误提示、可选固定折扣码显示、teaser 位置和颜色等 `Settings`。

Add only one instance to the homepage; JavaScript coordinates multiple accidental instances so only one opens automatically. / 首页只应添加一个实例；JavaScript 会协调误添加的多个实例，确保只有一个自动打开。

This version has no merchant `Blocks`; content is managed with section-level `Settings`. / 当前版本没有商家可添加的 `Blocks`，内容全部通过 Section 级 `Settings` 管理。

## Liquid Objects and Tags / Liquid 对象与标签

- `request.page_type`: limits rendering to the homepage / 限制只在首页渲染
- `request.design_mode`: supports predictable `Theme Editor` preview / 支持主题编辑器预览
- `section`, `section.settings`, `section.id`, `section.shopify_attributes`
- `shop`, `shop.name`
- `{% form 'customer' %}` and the `form` object
- `form.posted_successfully?`, `form.errors`, `form.email`
- `image_url`, `image_tag`, `asset_url`, `stylesheet_tag`, `default_errors`

## Shopify Customer Form / Shopify 客户表单

The form submits `contact[email]`, `contact[accepts_marketing]`, and newsletter tags through Shopify. Success is shown only when `form.posted_successfully?` is true; errors come from `form.errors`. / 表单通过 Shopify 提交 `contact[email]`、`contact[accepts_marketing]` 和 newsletter 标签。只有 `form.posted_successfully?` 为真时才显示成功状态，错误来自 `form.errors`。

Shopify Admin Discounts remains the discount source of truth, and Shopify Messaging remains the welcome-email source of truth. The theme contains no email API, discount generation, or fake success state. / Shopify 后台折扣仍是折扣事实来源，Shopify Messaging 仍是欢迎邮件事实来源。主题不包含邮件 API、折扣生成或伪造成功状态。

## CSS Structure / CSS 结构

All selectors use the `.unime-promo-popup` namespace. `CSS custom properties` receive colors and width from `Settings`; media queries cover mobile and short desktop viewports; `prefers-reduced-motion` disables non-essential animation. / 所有选择器使用 `.unime-promo-popup` 命名空间。通过 `CSS custom properties` 接收后台颜色和宽度；媒体查询覆盖手机端和低高度桌面端；`prefers-reduced-motion` 会关闭非必要动画。

## JavaScript Interaction / JavaScript 交互

- Opens the native `<dialog>` after the configured delay. / 按设置延迟打开原生 `<dialog>`。
- Converts close/decline into a floating teaser state. / 关闭或拒绝后切换为浮动 teaser。
- Uses `localStorage` or `sessionStorage` for dismissal frequency. / 使用 `localStorage` 或 `sessionStorage` 管理展示频率。
- Stores successful completion permanently for the current `campaign_key`. / 当前 `campaign_key` 成功提交后会持久记录完成状态。
- Uses `AbortController` and `shopify:section:*` events for safe repeated initialization and cleanup. / 使用 `AbortController` 和 `shopify:section:*` 事件安全重复初始化与清理。

## Reusable Parts / 可复用部分

The native customer form, dialog lifecycle, teaser, storage helper, responsive shell, scoped colors, and image settings can be adapted to other newsletter campaigns. / 原生客户表单、dialog 生命周期、teaser、存储工具、响应式外壳、局部颜色和图片设置可复用于其他订阅活动。

## Common Bugs / 常见 Bug

- Popup does not reappear: clear the matching storage keys or change `campaign_key`. / 弹窗不再出现：清除对应存储键或更换 `campaign_key`。
- Section uploads but is invisible: add it to the homepage template in `Theme Editor`. / Section 已上传但不显示：需要在首页模板中通过 `Theme Editor` 添加。
- Success email is missing: verify Shopify Messaging automation; theme code does not send email. / 没收到成功邮件：检查 Shopify Messaging 自动化，主题代码不会发邮件。
- Discount is invalid: verify the shared code in Shopify Admin Discounts. / 折扣码无效：检查 Shopify 后台 Discounts。
- Images are blank: upload desktop/mobile/teaser images and meaningful alt text. / 图片为空：上传桌面端、手机端、teaser 图片和合适的替代文字。

## `localStorage` and `campaign_key` Testing / 存储测试

For a clean test, use a private browser window, clear keys beginning with `unime-promo:<campaign_key>:`, or change `campaign_key` to a new value. A successful submit writes `completed`; dismissal writes `popup-dismissed` and optionally `teaser-dismissed`. / 全新测试可使用隐私窗口、清除以 `unime-promo:<campaign_key>:` 开头的键，或更换 `campaign_key`。成功提交写入 `completed`；关闭写入 `popup-dismissed`，关闭 teaser 还会写入 `teaser-dismissed`。

## Accessibility / 无障碍

Uses native `<dialog>` focus containment and Escape behavior, labelled controls, `aria-live`, error associations, visible focus styles, focus restoration, 44px controls, and reduced-motion support. Keyboard and screen-reader behavior still requires final testing inside a real unpublished Shopify theme. / 使用原生 `<dialog>` 焦点限制和 Escape 行为、可读标签、`aria-live`、错误关联、可见焦点样式、焦点恢复、44px 控件和减少动态效果支持。仍需在真实未发布 Shopify 主题中完成键盘和读屏测试。

## Performance / 性能

The component is dependency-free, loads scoped `Assets` only when the homepage section renders, uses responsive image widths, and initializes once per section instance. Images use lazy loading; merchants should still upload appropriately compressed media. / 组件无第三方依赖，只在首页 Section 渲染时加载局部 `Assets`，使用响应式图片宽度，并按 Section 实例初始化一次。图片为懒加载，但仍需上传合理压缩的素材。

## Next Improvements / 下次优化

- Add an unpublished Shopify theme screenshot, a close/reopen GIF, and a safe Preview URL. / 添加未发布 Shopify 主题截图、关闭/重开 GIF 和安全 Preview URL。
- Add locale translation keys if the storefront needs multilingual defaults. / 多语言店面可增加 locale 翻译键。
- Run real customer-form, keyboard, screen-reader, and Shopify Messaging integration tests in an unpublished theme. / 在未发布主题中完成真实客户表单、键盘、读屏和 Shopify Messaging 联调。
- Consider an expiring success state if future campaigns should re-target prior subscribers. / 如果未来活动需要再次触达已订阅访客，可考虑为完成状态增加过期时间。

## CV Bullet / 简历英文 Bullet

- Built a reusable Shopify `Liquid` newsletter popup with a native customer form, configurable `section schema`, responsive teaser UI, accessible `<dialog>` interactions, and campaign-aware `localStorage` frequency controls.
