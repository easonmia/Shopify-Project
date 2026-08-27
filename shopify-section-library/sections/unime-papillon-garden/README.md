# Unime Papillon Garden / 蝴蝶花园宣传 Section

## Status / 状态

Independent Shopify Online Store 2.0 section with local structural validation. Shopify Theme Preview remains pending separate authorization. No storefront screenshot or published-theme result is claimed. / 独立的 Shopify OS 2.0 Section，已完成本地结构验证。Shopify Theme Preview 仍需另行授权；目前不声称已有店面截图或发布结果。

## Purpose / 用途

Recreates the approved Papillon Garden desktop and mobile campaign composition with separate background and transparent text-art layers. The collection CTA remains a real accessible HTML link with a CSS-built ornamental frame and motion. / 使用独立桌面与手机背景图、透明文字图还原 Papillon Garden 宣传构图；Collection CTA 是真实、可访问的 HTML 链接，装饰边框和动画均由 CSS 实现。

## Source / 源码

- `source/sections/unime-papillon-garden.liquid`
- `source/assets/unime-papillon-garden.css`

The existing `Buttons Full Img` section is not imported or modified. / 不导入、不修改原 `Buttons Full Img` Section。

## Settings / 后台设置

- Desktop background image: recommended ratio `1672:941`.
- Mobile background image: recommended ratio `941:1672`.
- Desktop transparent text artwork: same `1672:941` canvas.
- Mobile transparent text artwork: same `941:1672` canvas.
- CTA label, link, and optional screen-reader label.
- Full-width or page-width layout.
- Optional entrance motion, off by default.

If one responsive image is absent, the other is used as a safe fallback. If both backgrounds are absent, an ivory placeholder is shown without an empty image request. / 单端图片缺失时自动使用另一端素材；两个背景都缺失时显示象牙色占位，不产生空图片请求。

## Interaction and accessibility / 交互与无障碍

The embedded raster button is cropped from the text artwork and replaced by a code CTA. Hover and keyboard focus rotate the two marks in opposite directions, move them outward, and lift the label. Mobile movement is limited to one pixel. Reduced-motion preferences disable decorative movement while preserving focus indication. / 文字图中的按钮会被裁掉并以代码 CTA 替代。鼠标悬浮与键盘焦点会让左右装饰反向旋转、向外移动并抬升文字；手机端位移最多 1px。减少动态偏好会关闭装饰动画，同时保留焦点提示。

## Validation boundary / 验证边界

The included zero-dependency Node tests check isolation, schema, responsive markup, accessibility, motion hooks, source parity, and protected-file hashes. Exact visual QA must be repeated in an authorized unpublished Shopify Theme Preview after the merchant selects the four artwork files. / 零依赖 Node 测试覆盖隔离性、Schema、响应式标记、无障碍、动画钩子、源码一致性和受保护文件哈希。商家选择四张素材后，仍需在获授权的未发布 Theme Preview 中完成精确视觉检查。
