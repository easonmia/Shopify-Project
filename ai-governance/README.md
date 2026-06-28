# AI Governance / AI 行为准则与复盘

This folder documents how AI should safely help with this Shopify project, and how project mistakes are reviewed after they happen.
这个文件夹用于记录 AI 如何安全参与 Shopify 项目，以及项目操作失误发生后如何复盘。

## Why This Exists / 为什么需要这个文件夹

Shopify themes are connected systems. A small edit to a product card, section, asset, snippet, or template can accidentally affect header, footer, cart, menu, collection pages, or the Theme Editor.
Shopify theme 是一个互相关联的系统。一个产品卡、section、asset、snippet 或 template 的小改动，也可能误伤 header、footer、cart、menu、collection 页面或 Theme Editor。

This folder makes AI collaboration more professional by separating:

- AI working rules / AI 工作规则
- Shopify theme safety checks / Shopify theme 安全检查
- Incident reviews / 操作失误复盘
- Rollback and recovery notes / 回滚与恢复记录

## Files / 文件

- [AI Shopify Theme Safety README](./AI-SHOPIFY-THEME-SAFETY-README.md)
  Main AI safety rulebook for Shopify theme work.
  Shopify theme 工作的 AI 安全准则主文档。

- [Incident Reviews](./incident-reviews/README.md)
  Index and template for reviewing mistakes or risky operations.
  项目操作失误和高风险操作的复盘索引与模板。

## AI Must Follow / AI 必须遵守

- Work on a feature branch, not directly on `main`. / 在 feature branch 工作，不直接改 `main`。
- State the intended file scope before meaningful edits. / 重要改动前说明预计会改哪些文件。
- Do not touch global systems unless the user approves. / 未经确认，不改全局系统。
- Do not publish Shopify themes. / 不发布 Shopify theme。
- Do not edit `.env`, GitHub secrets, payment, privacy, or customer data files. / 不改 `.env`、GitHub secrets、付款、隐私或客户数据。
- Prefer small commits and draft PRs. / 优先小提交和 draft PR。
- Verify dependencies, schema, and changed file scope before reporting completion. / 完成前检查依赖、schema 和改动范围。

## High-Risk Areas / 高风险区域

AI must ask before changing these areas:

- Header / 头部
- Footer / 页脚
- Product card global system / 产品卡全局系统
- Cart drawer or cart form behavior / 购物车抽屉或购物车表单行为
- Price, discount, policy, SEO, customer email, ads / 价格、折扣、政策、SEO、客户邮件、广告
- Shopify GitHub branch connection or theme publishing / Shopify GitHub 分支连接或 theme 发布

## How To Add A New Incident Review / 如何新增复盘案例

1. Create a new file in `incident-reviews/`.
   在 `incident-reviews/` 中新建文件。

2. Use the structure from the incident review index.
   使用复盘索引里的结构。

3. Keep it factual and useful: what happened, impact, root cause, prevention, and rollback.
   保持事实清楚：发生了什么、影响范围、根因、预防方式和回滚方式。

4. Link the related PR, commit, or local file when possible.
   尽量链接相关 PR、commit 或本地文件。
