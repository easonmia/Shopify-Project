# Promo Newsletter Popup Usage / 使用方式

## Install / 安装

1. Copy `source/unime-promo-popup.liquid` to `sections/unime-promo-popup.liquid`.
2. Copy `source/unime-promo-popup.css` to `assets/unime-promo-popup.css`.
3. Copy `source/unime-promo-popup.js` to `assets/unime-promo-popup.js`.
4. Add **Unime promo popup** to the homepage through Shopify `Theme Editor`.

中文：复制三个文件到主题对应目录，然后仅在首页通过 Shopify `Theme Editor` 添加 **Unime promo popup**。

## Required Admin Setup / 后台必需设置

- Create and verify the shared discount in Shopify Admin Discounts. / 在 Shopify 后台创建并验证固定折扣码。
- Configure the welcome email in Shopify Messaging. / 在 Shopify Messaging 配置欢迎邮件。
- Do not treat the theme as the source of truth for either operation. / 不要把主题当作折扣或邮件的事实来源。

## Theme Editor Checklist / 设置清单

- Enable popup / 启用弹窗
- Add only one section instance on the homepage / 首页只添加一个 Section 实例
- Use a unique `campaign_key` / 使用唯一 `campaign_key`
- Set display delay and dismissal frequency / 设置延迟和关闭频率
- Upload desktop, mobile, and teaser images / 上传桌面、手机和 teaser 图片
- Enter image alt text / 填写图片替代文字
- Configure copy, consent note, colors, and teaser placement / 配置文案、订阅说明、颜色和 teaser 位置
- Keep shared discount display disabled unless the code already exists in Shopify Admin / 只有后台折扣已存在时才启用固定码展示

## Functional Test / 功能测试

1. Use a private window or a new `campaign_key`.
2. Confirm delayed opening, Escape close, backdrop close, decline close, and teaser reopen.
3. Close the teaser and refresh to verify the selected frequency.
4. Submit an invalid email and verify browser/native error handling.
5. On an unpublished Shopify theme, submit a safe test email and verify `form.posted_successfully?`, customer marketing consent, and Shopify Messaging separately.

中文：使用隐私窗口或新 `campaign_key`，依次验证打开、Escape、背景关闭、拒绝、teaser 重开、频率持久化和真实 Shopify 表单状态。

## Responsive and Accessibility Test / 响应式与无障碍测试

- Desktop: 1440×900 and short-height viewport / 桌面端及低高度窗口
- Tablet: 768×1024 / 平板
- Mobile: 390×844 and 320px width / 手机端与窄屏
- Keyboard: Tab, Shift+Tab, Enter, Space, Escape / 键盘操作
- Focus: initial focus, teaser focus, and return focus / 初始焦点、teaser 焦点与焦点恢复
- Reduced motion and screen reader / 减少动态效果和读屏

## Preview Assets / 预览素材

- Desktop local preview: `previews/promo-popup-desktop.png` / 已添加桌面端本地效果图
- Mobile local preview: `previews/promo-popup-mobile.png` / 已添加手机端本地效果图
- Teaser local preview: `previews/promo-popup-teaser-card.png` / 已添加 Teaser 本地效果图
- Design overview: `previews/promo-popup-design-overview.png` / 已添加设计总览
- Close-to-teaser GIF: **Image required / 待上传**
- Theme Editor settings screenshot: **Image required / 待上传**
