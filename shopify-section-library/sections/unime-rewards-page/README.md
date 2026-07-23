# Unime Rewards Page / Unime 会员奖励页面

## Status / 状态

Reusable source and bilingual documentation are included. The implementation was checked in an unpublished Shopify theme and does not change or publish the live storefront. / 已整理可复用源码和中英文文档，并在未发布的 Shopify Theme 中完成检查；本条目不会修改或发布线上店铺。

- Desktop screenshot / 桌面截图：**Required / 待上传**
- Mobile screenshot / 手机截图：**Required / 待上传**
- FAQ interaction GIF / FAQ 交互 GIF：**Required / 待上传**
- Theme Editor screenshot / 主题编辑器截图：**Required / 待上传**
- Preview URL / 预览链接：**Not provided / 未提供**

## Purpose / 页面功能

Creates a public Unime Club landing page with a hero, program steps, earning rules, reward examples, member benefits, referral marketing, FAQ disclosures, and a final CTA. The page is intentionally state-neutral: it markets the program but does not calculate or display a customer's live balance, tier, redemption status, referral code, or account activity. / 创建一个公开的 Unime Club 落地页，包括 Hero、参与步骤、积分规则、奖励示例、会员权益、推荐营销、FAQ 和最终 CTA。页面刻意保持无客户状态：只介绍计划，不计算或展示客户的实时积分、等级、兑换状态、推荐码或账户活动。

## Client Wording / 客户可能怎么描述

- “Build a branded loyalty and rewards page that matches this editorial reference.” / “做一个符合这张艺术感参考图的会员积分页面。”
- “Let customers understand how to earn and redeem points.” / “让客户清楚了解如何赚取和兑换积分。”
- “Make every section editable in the Shopify Theme Editor.” / “每个区域都需要在 Shopify Theme Editor 中配置。”
- “Use graceful image fallbacks and keep the page usable before photography is ready.” / “图片没准备好时也不能出现破图或空白固定高度。”
- “Send logged-out visitors to sign in without faking loyalty data.” / “未登录访客可以去登录，但不要伪造真实积分数据。”

## Source Files / 源码文件

Theme source remains in its original location. Reusable copies are stored under `source/`. / 主题源码保留在原位置，可复用副本位于 `source/`。

- `source/sections/unime-club-hero.liquid`
- `source/sections/unime-club-how-it-works.liquid`
- `source/sections/unime-club-program-overview.liquid`
- `source/sections/unime-club-member-benefits.liquid`
- `source/sections/unime-club-referral.liquid`
- `source/sections/unime-club-faq.liquid`
- `source/sections/unime-club-final-cta.liquid`
- `source/templates/page.unime-club.json`
- `source/assets/unime-club-lace-ornament.png`
- `source/tests/unime-club-page.test.mjs`

CSS is intentionally scoped inside each Liquid section's `{% stylesheet %}` block. No separate CSS asset is required. The page uses no custom JavaScript; the FAQ relies on native `<details>` and `<summary>`. / CSS 刻意放在各个 Liquid Section 的 `{% stylesheet %}` 中并进行局部命名，不需要独立 CSS 文件。页面没有自定义 JavaScript；FAQ 使用原生 `<details>` 和 `<summary>`。

## Page Composition / 页面结构

1. `unime-club-hero`: one H1, account CTAs, optional desktop/mobile imagery, and responsive copy-to-image fades.
2. `unime-club-how-it-works`: editable step blocks.
3. `unime-club-program-overview`: earning-rule and reward-example blocks.
4. `unime-club-member-benefits`: editable benefit cards.
5. `unime-club-referral`: referral marketing copy, CTA, and optional responsive imagery.
6. `unime-club-faq`: keyboard-native disclosure blocks.
7. `unime-club-final-cta`: account CTAs with an optional mirrored lace asset.

中文：

1. Hero：唯一 H1、账户 CTA、可选桌面/手机图片和文字到图片的渐变过渡。
2. 参与步骤：可配置 Step Blocks。
3. 积分概览：赚取规则和奖励示例 Blocks。
4. 会员权益：可配置图片卡片。
5. 推荐好友：推荐文案、CTA 和响应式图片。
6. FAQ：键盘原生可操作的折叠内容。
7. 最终 CTA：账户入口和可选镜像蕾丝装饰。

## Liquid Objects, Variables, and Conditions / Liquid 对象、变量与条件

- `section`, `section.id`, `section.settings`, `section.blocks`, `block.settings`, `block.shopify_attributes`
- `customer`: selects the signed-in account destination when available / 已登录时选择账户目的地
- `routes.storefront_login_url`: logged-out account fallback / 未登录账户入口
- `routes.account_url`: signed-in or Theme Editor fallback / 已登录或主题编辑器账户入口
- `image_url` and `image_tag`: responsive Shopify image output / 响应式 Shopify 图片输出
- `default`: supplies safe account-route and image-alt fallbacks / 提供安全的账户链接和图片替代文本回退
- `if image != blank`: prevents broken image markup and fixed empty media shells / 防止图片为空时输出破图或固定空媒体区域
- `for block in section.blocks`: renders merchant-configurable steps, rules, rewards, benefits, and FAQs / 渲染商家配置的内容 Blocks

## Schema Settings and Blocks / Schema 设置与 Blocks

Section-level settings cover headings, rich text, CTA labels and URLs, desktop/mobile imagery, alt text, mobile order, colors, spacing, accessibility labels, and lace opacity. / Section 设置覆盖标题、富文本、CTA 文案与链接、桌面/手机图片、替代文本、手机排序、颜色、间距、无障碍标签和蕾丝透明度。

Block types:

- `Step`: icon, heading, description / 步骤图标、标题、说明
- `Earning rule`: activity, detail, points label / 积分活动、说明、积分标签
- `Reward example`: badge, points, reward value, detail / 奖励标签、积分、奖励值、说明
- `Benefit`: image, alt text, icon, heading, description, optional link / 权益图片、替代文本、图标、标题、说明和可选链接
- `Question`: question, rich-text answer, default-open state / 问题、富文本答案、默认展开状态

## CSS Structure / CSS 结构

Each section has its own `.unime-club-*` namespace and section-specific CSS custom properties. Desktop multi-column layouts collapse at tablet and mobile breakpoints; empty image states reflow rather than reserving fixed space. Hero and referral pseudo-elements create responsive fades between copy and photography. Focus-visible styles remain local to page controls. / 每个 Section 使用独立的 `.unime-club-*` 命名空间和 CSS 变量。桌面多栏布局会在平板和手机断点折叠；没有图片时内容会重新排版而不是保留固定空白。Hero 和 Referral 使用伪元素实现文字与照片之间的响应式渐变，并提供局部 `:focus-visible` 样式。

## JavaScript Interaction / JavaScript 交互

No custom JavaScript is required. Native links handle CTA navigation and native `<details>/<summary>` elements provide FAQ open/close behavior, keyboard support, and browser-managed disclosure state. / 不需要自定义 JavaScript。CTA 使用原生链接导航；FAQ 使用原生 `<details>/<summary>`，由浏览器提供展开/关闭、键盘操作和状态管理。

## Static Marketing vs. Real Loyalty Data / 静态展示与真实 Loyalty 数据

The page contains merchant-editable marketing values based on the supplied LoyaltyLion configuration. It is not connected to live LoyaltyLion customer data. LoyaltyLion and Shopify Customer Accounts remain the sources of truth for enrollment, balances, tiers, redemption, referral links, and account activity. / 页面展示的是根据所提供 LoyaltyLion 配置整理的、可由商家编辑的营销信息，并未连接实时 LoyaltyLion 客户数据。注册状态、积分余额、等级、兑换、推荐链接和账户活动仍以 LoyaltyLion 与 Shopify Customer Accounts 为事实来源。

Do not describe the reward cards as a real logged-in wallet or redemption interface. / 不要把奖励卡片描述成真实的登录钱包或兑换界面。

## Reusable Parts / 可复用部分

- Seven-section page architecture and JSON template / 七 Section 页面架构和 JSON 模板
- Account-route fallback pattern / 账户路由回退逻辑
- Responsive optional-image shell / 可选图片的响应式布局
- Copy-to-image fade treatment / 文字到图片的渐变处理
- Merchant-configurable list and card blocks / 可配置列表和卡片 Blocks
- Native accessible FAQ / 原生无障碍 FAQ
- Mirrored decorative asset treatment / 镜像装饰素材处理

## Common Bugs / 常见 Bug

- Template does not appear: confirm `.shopifyignore` includes `!templates/page.unime-club.json`. / 找不到模板：确认 `.shopifyignore` 包含该例外。
- Page is blank: assign `page.unime-club` to a Shopify Page and verify all seven sections exist. / 页面为空：为 Shopify Page 分配模板并确认七个 Section 均存在。
- Image is absent: choose an image in Theme Editor; blank media is an intentional fallback. / 没有图片：在主题编辑器选择图片；空媒体是设计好的回退状态。
- CTA opens the account area instead of loyalty UI: enter a confirmed LoyaltyLion destination in the URL setting. / CTA 进入账户页而不是 Loyalty UI：在 URL 设置中填写已确认的 LoyaltyLion 地址。
- Values no longer match the program: update Theme Editor content after verifying the active LoyaltyLion rules. / 数值与计划不一致：核对当前 LoyaltyLion 规则后再更新主题内容。
- Lace looks soft or heavy: use a compressed transparent PNG/WebP and adjust `lace_opacity`. / 蕾丝过重或发糊：使用压缩后的透明 PNG/WebP 并调整透明度。

## Accessibility / 无障碍

The composition uses one H1, sequential section headings, semantic lists, native disclosures, visible focus styles, descriptive image alt settings, and minimum 44px CTA targets. There is no forced motion. Final screen-reader and full keyboard verification should still be repeated whenever merchant content or destinations change. / 页面使用唯一 H1、连续的 Section 标题、语义列表、原生折叠控件、可见焦点样式、图片替代文本设置和至少 44px 的 CTA。没有强制动画。商家内容或链接变化后仍应重新完成读屏和完整键盘验证。

## Performance / 性能

Shopify responsive image filters are used and non-hero images are lazy loaded. Blank image settings render no image request. The included lace PNG has transparency and is approximately 1.4 MB; compress or convert it before production use if equivalent visual quality can be retained. / 使用 Shopify 响应式图片 Filter，非 Hero 图片采用懒加载；图片为空时不会发出请求。当前透明蕾丝 PNG 约 1.4 MB，正式使用前建议在保持视觉质量的前提下压缩或转换格式。

## Next Improvements / 下次优化

- Add original Unime photography and confirm crop/alt text at every breakpoint. / 添加品牌原图并检查各断点裁剪和替代文本。
- Compress the decorative lace asset. / 压缩蕾丝装饰素材。
- Replace account fallbacks with confirmed LoyaltyLion destinations if available. / 获得稳定地址后替换为 LoyaltyLion 入口。
- Localize default content with theme translation keys if multilingual storefront support is required. / 多语言店铺可增加主题翻译键。
- Add automated visual regression coverage for desktop and mobile. / 增加桌面和手机视觉回归测试。
- Revalidate marketing values whenever program rules change. / 积分计划变化时重新核对营销数值。

## CV Bullet / 简历英文 Bullet

- Built a modular Shopify Online Store 2.0 rewards landing page with seven configurable Liquid sections, responsive editorial layouts, native accessible FAQ interactions, customer-account route fallbacks, and a state-neutral architecture that keeps live loyalty data with LoyaltyLion.
