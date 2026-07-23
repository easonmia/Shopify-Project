# Unime Rewards Page Notes / 学习笔记

## Architecture / 架构

The feature is a page system rather than one oversized section. Seven independent sections are composed by a dedicated JSON template, allowing merchants to reorder, hide, and edit meaningful page regions while keeping selectors, schema, and empty states isolated. / 该功能是一个页面系统，而不是单个超大型 Section。七个独立 Section 由专用 JSON 模板组合，商家可以调整、隐藏或编辑有意义的页面区域，同时保持选择器、Schema 和空状态隔离。

## Data Model / 数据模型

The page separates public marketing truth from customer-specific loyalty truth:

- Marketing values are editable strings and blocks. / 营销数值是可编辑文案与 Blocks。
- Account CTAs use Shopify route fallbacks. / 账户 CTA 使用 Shopify 路由回退。
- No Liquid object is treated as a source for LoyaltyLion balances or tiers. / 不将任何 Liquid 对象当作 LoyaltyLion 余额或等级来源。
- No enrollment, redemption, referral, or discount mutation exists in theme code. / 主题代码不执行注册、兑换、推荐或折扣 Mutation。

## Verified Marketing Inputs / 已核对的营销输入

The initial defaults were based on supplied LoyaltyLion screenshots:

- Purchase: 5 points
- Join: 100 points
- Visit: 5 points, once per week
- Birthday: 150 points
- Refer a friend: 200 points after a qualifying purchase
- Referred friend: 10% off with NZ$10 minimum spend
- NZ$5 voucher: 500 points
- NZ$10 voucher: 1,000 points

These values are not live API results. Reverify them whenever the loyalty program changes. Review rewards, points expiry, return behavior, and discount stacking were intentionally not asserted without evidence. / 这些数值不是实时 API 结果。计划变化时必须重新核对；在没有证据时，不声明评论积分、积分过期、退货处理或折扣叠加。

## Review Notes / Review 记录

- All Rewards selectors are scoped under `.unime-club-*`; no Header, Footer, Product Card, Cart, `theme.liquid`, or global CSS was modified. / 所有选择器均在 Rewards 命名空间内，没有修改 Header、Footer、Product Card、Cart、`theme.liquid` 或全局 CSS。
- Images render only when their settings are present. / 仅在图片设置存在时渲染图片。
- Hero owns the only H1. / Hero 拥有唯一 H1。
- FAQ uses native disclosure controls and no custom JavaScript. / FAQ 使用原生折叠控件，不需要自定义 JavaScript。
- The Hero and Referral fades are responsive and remain absent when there is no media. / Hero 与 Referral 渐变响应式适配，无图片时不会残留。
- The final CTA lace remains decorative and behind readable CTA content. / Final CTA 蕾丝位于内容后方，不影响可读性。
- The current lace PNG is approximately 1.4 MB and should be optimized before production if possible. / 当前蕾丝 PNG 约 1.4 MB，正式使用前建议优化。

## Validation Record / 验证记录

- `node --test tests/unime-club-page.test.mjs`: 17/17 passed.
- Targeted Shopify Liquid validation: 8/8 Rewards files passed.
- `npm run build:production`: completed with existing Webpack warnings; the generated non-Rewards CSS differences were restored and are not part of this library.
- Repository `npm run lint:js`: cannot run because the unchanged script targets missing `./src/js`.
- Full Theme Check: existing repository baseline contains 5 errors and 198 warnings in unrelated, unchanged files; no listed error belongs to an `unime-club-*` file.

中文：Rewards 定向测试和 Liquid 验证通过。仓库级 ESLint 与完整 Theme Check 仍有既有基线问题，必须与本功能结果分开记录；非 Rewards 编译输出不属于本条目。

## Common Debug Workflow / 常见调试流程

1. Confirm the Shopify Page uses `page.unime-club`.
2. Confirm `.shopifyignore` allows the JSON template.
3. Confirm all seven section files exist.
4. Inspect blank image settings before diagnosing a missing image as a rendering bug.
5. Check CTA settings before assuming a LoyaltyLion destination is hardcoded.
6. Compare marketing copy with the current LoyaltyLion Admin configuration.
7. Test FAQ with keyboard controls before adding JavaScript.

中文：依次检查页面模板、`.shopifyignore`、七个 Section、图片设置、CTA 地址、当前 LoyaltyLion 配置和原生 FAQ 键盘操作。

## Accessibility and Performance Follow-up / 无障碍与性能跟进

- Repeat keyboard and screen-reader checks after real merchant content is assigned. / 添加真实内容后重新完成键盘和读屏测试。
- Verify long localized content and 320px layouts. / 检查多语言长文案和 320px 窄屏。
- Optimize the lace asset and merchant photography. / 优化蕾丝和商家摄影素材。
- Confirm LCP behavior after a real Hero image is uploaded. / 上传真实 Hero 后检查 LCP。
- Keep decorative images empty-alt where appropriate and informative images descriptive. / 装饰图片使用空替代文本，信息图片使用描述性替代文本。

## Portfolio Evidence Still Needed / 作品集仍需素材

- Desktop implementation screenshot: **Required / 待上传**
- Mobile implementation screenshot: **Required / 待上传**
- FAQ open/close GIF: **Required / 待上传**
- Theme Editor settings screenshot: **Required / 待上传**
- Source-reference comparison: **Optional / 可选**
- Unpublished-theme Preview URL: **Required before claiming a shareable Shopify preview / 宣称可分享预览前需要**

## Next Optimization Ideas / 下次优化

- Connect CTA destinations to confirmed LoyaltyLion routes. / 连接已确认的 LoyaltyLion 地址。
- Add localized defaults through translation keys. / 使用翻译键添加多语言默认值。
- Add automated screenshot comparison across reference, desktop, and mobile. / 增加参考图与桌面、手机的自动截图对比。
- Consider extracting repeated heading-divider styles into an intentionally shared theme utility only if several pages adopt the same visual system. / 只有多个页面共用时，才考虑将重复标题装饰提取为共享 Theme Utility。
