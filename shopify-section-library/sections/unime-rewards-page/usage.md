# Unime Rewards Page Usage / 使用方式

## Install / 安装

Copy the reusable files into the matching theme directories without moving or deleting the original library package. / 将可复用文件复制到主题对应目录，不要移动或删除 Library 包。

1. Copy `source/sections/*.liquid` to `sections/`.
2. Copy `source/templates/page.unime-club.json` to `templates/`.
3. Copy `source/assets/unime-club-lace-ornament.png` to `assets/` if the default decoration is needed.
4. Ensure `.shopifyignore` does not exclude the page template.
5. Create or choose a Shopify Page and assign the `page.unime-club` template.
6. Configure the seven sections through Shopify `Theme Editor`.
7. Test only on an unpublished theme before any live-store decision.

中文：

1. 将七个 Liquid 文件复制到 `sections/`。
2. 将页面模板复制到 `templates/`。
3. 如需默认装饰，将透明蕾丝图片复制到 `assets/`。
4. 确认 `.shopifyignore` 没有排除页面模板。
5. 创建或选择 Shopify Page，并分配 `page.unime-club` 模板。
6. 在 Shopify `Theme Editor` 配置七个 Section。
7. 任何线上决定前，只在未发布主题中测试。

## Recommended Theme Editor Order / 推荐页面顺序

1. Unime Club hero
2. Unime Club steps
3. Unime Club program
4. Unime Club benefits
5. Unime Club referral
6. Unime Club FAQ
7. Unime Club final CTA

The supplied JSON template already uses this order. / 提供的 JSON 模板已按此顺序组合。

## Content Setup Checklist / 内容设置清单

- Verify every points and reward value against the active loyalty configuration. / 对照当前 Loyalty 配置核对所有积分与奖励。
- Upload desktop and mobile Hero images, or intentionally retain the approved blank-image fallback. / 上传 Hero 桌面和手机图片，或明确保留已验收的无图状态。
- Upload benefit images and meaningful alt text. / 上传权益图片并填写有意义的替代文本。
- Upload referral imagery and verify the copy-to-image fade. / 上传推荐图片并检查渐变过渡。
- Enter confirmed Join, Sign-in, View-points, and Referral destinations when available. / 获得稳定地址后填写注册、登录、查看积分和推荐入口。
- Add FAQ answers only for confirmed policies. / FAQ 只填写已确认政策。
- Select the lace decoration and tune opacity without reducing CTA contrast. / 选择蕾丝装饰并调整透明度，不能降低 CTA 对比度。

## Loyalty Data Boundary / Loyalty 数据边界

Treat the page as public marketing content. Do not add Liquid conditions that pretend to know a customer's points, tier, redemption status, referral code, or eligibility. Use the official LoyaltyLion customer experience or confirmed customer-account destination for those states. / 将页面视为公开营销内容。不要增加假装知道客户积分、等级、兑换状态、推荐码或资格的 Liquid 条件；这些状态应由官方 LoyaltyLion 客户体验或已确认的 Customer Account 入口负责。

## Responsive Test / 响应式测试

- Desktop: 1440×900 and the supplied 864px-wide reference composition / 桌面和参考图宽度
- Tablet: 768×1024 / 平板
- Mobile: approximately 390×844 and 320px narrow width / 手机和窄屏
- Confirm no horizontal overflow, clipped CTAs, fixed empty media height, or unreadable gradients. / 检查横向溢出、CTA 裁切、固定空媒体高度和不可读渐变。
- Check long headings and merchant-edited rich text. / 检查长标题和商家修改后的富文本。

## Accessibility Test / 无障碍测试

- Confirm only the Hero owns the page H1. / 确认只有 Hero 使用 H1。
- Tab through every CTA and FAQ summary. / 使用 Tab 检查所有 CTA 和 FAQ。
- Activate FAQ rows with Enter and Space. / 使用 Enter 和 Space 操作 FAQ。
- Confirm visible focus and at least 44px targets. / 确认焦点可见且点击区域至少 44px。
- Verify image alt text or intentional decorative treatment. / 检查替代文本或明确的装饰图片处理。
- Verify CTA contrast over the lace decoration. / 检查蕾丝背景上的 CTA 对比度。
- Repeat screen-reader testing after merchant content changes. / 商家内容改变后重新进行读屏测试。

## Validation Commands / 验证命令

```bash
node --test tests/unime-club-page.test.mjs
git diff --check
```

Run Shopify Theme Check from the theme root. Record unrelated repository baseline errors separately from Rewards-specific validation. / 在主题根目录运行 Shopify Theme Check，并将仓库既有错误与 Rewards 新增错误分开记录。

## Preview Evidence Still Required / 仍需补充的预览素材

- Desktop storefront screenshot / 桌面 Storefront 截图
- Mobile storefront screenshot / 手机 Storefront 截图
- Theme Editor settings screenshot / Theme Editor 设置截图
- FAQ open/close GIF / FAQ 展开关闭 GIF
- Optional source-vs-implementation comparison / 可选参考图对比图
- Safe unpublished Preview URL / 安全的未发布预览链接
