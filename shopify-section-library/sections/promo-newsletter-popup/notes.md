# Promo Newsletter Popup Notes / 学习笔记

## Architecture / 架构

The component separates `Liquid`, CSS, and JavaScript into three files. `Liquid` owns Shopify data and native form truth, CSS owns scoped presentation, and JavaScript owns dialog, teaser, focus, and storage state. / 组件将 `Liquid`、CSS 和 JavaScript 分为三个文件：`Liquid` 管理 Shopify 数据与原生表单事实，CSS 管理局部视觉，JavaScript 管理 dialog、teaser、焦点和存储状态。

## State Model / 状态模型

- No stored state: open after delay / 无记录：延迟后打开
- `popup-dismissed`: show teaser until its dismissal expires / 已关闭弹窗：显示 teaser
- `teaser-dismissed`: hide both until frequency expires / 已关闭 teaser：按频率隐藏
- `completed`: hide popup and teaser for the same `campaign_key` / 已完成订阅：同一 `campaign_key` 永久隐藏
- `form.errors`: reopen with real server error / 原生错误：重新打开并显示服务器错误

## Review Notes / Review 记录

- Native `{% form 'customer' %}` is retained; no fake asynchronous submission. / 保留原生客户表单，没有伪造异步提交。
- Selectors are scoped under `.unime-promo-popup`; no global theme selectors were changed. / 选择器均在组件命名空间内，没有修改全局主题选择器。
- Initialization is guarded by `data-promo-initialized`; `AbortController` cleans listeners on section unload. / 使用初始化标记防止重复绑定，并在 Section 卸载时清理事件。
- Responsive CSS covers desktop, mobile, and short-height viewports. / 响应式 CSS 覆盖桌面端、手机端与低高度窗口。
- Multiple accidental instances initialize safely, but only one owns automatic opening. / 多个误添加实例可安全初始化，但只有一个负责自动打开。
- Final native form, Shopify Messaging, keyboard, and screen-reader checks still require an unpublished Shopify theme. / 最终原生表单、Shopify Messaging、键盘和读屏验证仍需在未发布主题中进行。

## Common Debug Workflow / 常见调试流程

1. Inspect `unime-promo:<campaign_key>:*` in browser storage.
2. Confirm the section renders only on `request.page_type == 'index'`.
3. Confirm the homepage template contains a section instance.
4. Separate Shopify `form.errors` from browser validation errors.
5. Check Shopify Admin Discounts and Shopify Messaging independently.

中文：先检查浏览器存储键、首页渲染条件和模板实例，再区分 Shopify 表单错误与浏览器验证；折扣和邮件必须分别到后台检查。

## Portfolio Evidence Still Needed / 作品集仍需素材

- Desktop local implementation preview: added / 桌面端本地实现效果图：已添加
- Mobile local implementation preview: added / 手机端本地实现效果图：已添加
- Teaser local implementation preview: added / Teaser 本地实现效果图：已添加
- Design overview: added / 设计总览：已添加
- Popup close → teaser reopen GIF: **Image required / 待上传**
- Theme Editor configuration screenshot: **Image required / 待上传**
- Unpublished Shopify theme screenshot or Preview URL: **Required before claiming Shopify deployment / 宣称 Shopify 部署前必须补充**
