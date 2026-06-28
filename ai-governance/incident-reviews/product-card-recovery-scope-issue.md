# Incident: Product Card Recovery Scope Issue / 事件：产品卡恢复范围失控

## Summary / 概要

A previous recovery task started from product-card work, but the recovery scope became too broad and risked affecting unrelated Shopify theme areas.
之前一次恢复任务原本围绕产品卡，但恢复范围变得过大，可能影响不相关的 Shopify theme 区域。

## Impact / 影响

Risk areas included:

- Header / 头部
- Footer / 页脚
- Menu drawer / 菜单抽屉
- Cart drawer / 购物车抽屉
- Search / 搜索
- Collection filters / Collection 筛选
- Product card layout / 产品卡布局
- Custom section styling / 自定义 section 样式
- Page templates / 页面模板

## Root Cause / 根因

The work mixed multiple concerns into one recovery path:

- Product card layout recovery / 产品卡布局恢复
- Cart behavior recovery / 购物车行为恢复
- Custom section CSS recovery / 自定义 section CSS 恢复
- Broader theme file restoration / 更大范围的 theme 文件恢复

The missing dependency map made it too easy to restore or inspect files outside the intended feature.
缺少依赖清单，导致恢复或检查时容易碰到目标功能之外的文件。

## What Fixed It / 如何修复

- Created an AI Shopify Theme Safety README. / 创建 AI Shopify Theme Safety README。
- Documented file scope rules before edits. / 记录改动前的文件范围规则。
- Required section dependency checks for CSS, JS, snippets, and templates. / 要求检查 section 对 CSS、JS、snippet 和 template 的依赖。
- Separated source upload, media upload, and documentation work into smaller commits and PR updates. / 把源码上传、图片上传和文档整理拆成更小的提交和 PR 更新。

## Prevention Rules / 预防规则

- Do not restore the whole theme for a product-card-only issue. / 不要为了产品卡问题恢复整个 theme。
- Always list files to inspect, files to edit, and files not to touch before meaningful edits. / 重要改动前列出要检查、要修改和不能碰的文件。
- Keep global systems such as header, footer, cart, menu, price, policy, SEO, and customer data behind explicit user approval. / 对 header、footer、cart、menu、价格、政策、SEO 和客户数据等全局系统，必须先获得明确确认。
- Use small commits and draft PRs. / 使用小提交和 draft PR。
- Verify schema, dependency files, and changed file scope before final reporting. / 最终汇报前检查 schema、依赖文件和改动范围。

## Rollback Notes / 回滚记录

For a bad commit:

```bash
git revert <commit-hash>
```

For one bad file:

```bash
git restore --source <safe-commit> -- path/to/file
```

Avoid destructive rollback commands unless explicitly approved:

```bash
git reset --hard
git checkout -- .
```
