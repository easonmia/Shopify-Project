# Marquee Announcement Bar / 跑马灯公告栏

## Status / 状态

Code added to this library. / 源码已放入本 section library。

## Source Files / 源码文件

- Theme section source / Shopify 主题源码: `sections/announcement-marquee.liquid`
- Theme asset source / Shopify 样式源码: `assets/announcement-marquee.css`
- Library copy / Library 内源码副本: `source/announcement-marquee.liquid`
- Library copy / Library 内样式副本: `source/announcement-marquee.css`

## Purpose / 功能

Displays a scrolling announcement message with editable text, link, background color, and text color. / 展示一个可滚动的公告栏，可以在 Theme Editor 中编辑文字、链接、背景色和文字颜色。

## Client Wording / 客户可能怎么说

- "Can we add a moving announcement bar for discounts?" / “能不能加一个滚动的折扣公告栏？”
- "I want a top bar that repeats free shipping or signup messages." / “我想要一个顶部栏循环显示免运费或订阅优惠信息。”

## Shopify Concepts Used / 使用到的 Shopify 概念

- `Liquid`
- `section schema`
- `settings`
- `asset_url`
- `stylesheet_tag`
- `for` loop

## Schema Settings / Schema 设置项

- `announcement_text`: announcement copy / 公告文字
- `announcement_link`: click target / 点击跳转链接
- `bg_color`: background color / 背景颜色
- `text_color`: text color / 文字颜色

## CSS Structure / CSS 结构

- `.marquee-bar`: outer container / 外层容器
- `.marquee-content`: animated scrolling row / 滚动内容行
- `@keyframes scroll-left`: horizontal marquee animation / 横向滚动动画
- responsive classes: `.desktop-only`, `.mobile-only` / 响应式显示类

## JavaScript Interaction / JS 交互

No JavaScript is required. The animation is CSS-only. / 不需要 JavaScript，动画由 CSS 完成。

## Reusable Points / 可复用点

- Can be reused for sale messages, shipping notices, launch announcements, or signup incentives. / 可用于折扣、免运费、新品发布、订阅优惠等公告。
- The CSS variables make color customization simple. / 使用 CSS 变量，颜色设置很容易复用。

## Common Bugs / 常见 Bug

- Invalid `section schema` JSON if trailing commas are left inside settings. / `schema` 里多余逗号会导致 JSON 无效。
- Empty link can make the whole bar clickable with no target. / 链接为空时，整条公告栏可能仍然表现为可点击。
- Motion should be checked for accessibility. / 滚动动画需要注意无障碍体验。

## Next Optimization / 下次优化

- Add a `display_mode` setting if desktop/mobile visibility should be controlled in Theme Editor. / 如果需要后台控制桌面端或移动端显示，可以增加 `display_mode` 设置。
- Add pause-on-hover or reduced-motion support. / 可以增加 hover 暂停或减少动态效果支持。
- Add screenshots and storefront preview links. / 补充真实效果截图和 storefront 预览链接。

## CV Bullet / 简历 Bullet

- Built a reusable Shopify `Liquid` marquee announcement section with editable `section schema` settings, CSS-only animation, and asset-based styling.
- 构建可复用的 Shopify `Liquid` 跑马灯公告栏，通过 `section schema` 支持后台配置，并使用 CSS 动画实现轻量交互。
