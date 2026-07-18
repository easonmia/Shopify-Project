# Promo Newsletter Popup Dependencies / 依赖说明

## Required Theme Files / 必需主题文件

- `sections/unime-promo-popup.liquid`
- `assets/unime-promo-popup.css`
- `assets/unime-promo-popup.js`

## Shopify Dependencies / Shopify 依赖

- Online Store 2.0 homepage JSON template / Online Store 2.0 首页 JSON 模板
- Shopify native `{% form 'customer' %}` endpoint / Shopify 原生客户表单
- Shopify Admin Discounts for the real shared code / Shopify 后台 Discounts 管理真实固定码
- Shopify Messaging for the welcome email / Shopify Messaging 管理欢迎邮件

## Browser Dependencies / 浏览器依赖

- Native `<dialog>`
- `localStorage` and `sessionStorage`
- `AbortController`
- `CSS custom properties`, `color-mix()`, `:has()`, and dynamic viewport units

The target is modern evergreen browsers. No third-party JavaScript or CSS library is required. / 面向现代常青浏览器，不依赖第三方 JavaScript 或 CSS 库。

## Not Included / 不包含

- Email delivery logic or API calls / 邮件发送逻辑或 API
- Discount creation or validation / 折扣创建或验证
- Shopify Messaging automation setup / Shopify Messaging 自动化设置
- Homepage `templates/index.json` / 首页模板配置
- Uploaded images / 已上传图片
- Live theme publication / 线上主题发布

## Required Media / 必需素材

- Desktop popup image: **Image required / 待上传**
- Mobile popup image: **Image required / 待上传**
- Optional teaser image: **Image required / 待上传**
