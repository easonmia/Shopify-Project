# AI Shopify Theme Safety README

> Human-readable and AI-readable rules for working on the Unime Nails Shopify theme.
> 给人和 AI 都能看懂的 Shopify theme 安全协作守则。

## Purpose / 目的

This README exists because a previous product-card recovery accidentally affected unrelated theme areas, including header, footer, menu, cart, and custom section styling.

这份 README 是为了避免再次发生类似事故：原本只应该恢复产品卡或某几个 section，但实际影响到了 header、footer、menu、cart 和自定义 section 样式。

Use this document before any meaningful Shopify theme change.

任何较重要的 Shopify theme 改动前，都先看这份文件。

## Golden Rule / 核心原则

Do not treat the Shopify theme as one loose group of files. Treat it as a connected system.

不要把 Shopify theme 当成一堆随便替换的文件。它是一个互相依赖的系统。

Before editing, always know:

- What feature is being changed.
- Which files belong to that feature.
- Which files must not be touched.
- Which CSS, JS, snippets, templates, and settings the feature depends on.
- How to verify that unrelated areas still work.

改动前必须知道：

- 这次到底改什么功能。
- 哪些文件属于这个功能。
- 哪些文件绝对不要碰。
- 这个功能依赖哪些 CSS、JS、snippets、templates、settings。
- 如何验证其他区域没有被影响。

## What Went Wrong Before / 之前的问题

### 1. Scope Was Too Wide / 改动范围失控

The task started around product cards, but recovery touched or affected unrelated areas.

任务原本围绕产品卡，但恢复过程中影响到了不相关区域。

Risk areas:

- Header
- Footer
- Menu drawer
- Cart drawer
- Search
- Collection filters
- Product cards
- Page templates
- Custom sections
- Global CSS and JS

### 2. Dependencies Were Missed / 漏掉依赖文件

Some custom sections still rendered text and images, but their `.autostyle.css` files were missing. The result looked like broken UI even though the Liquid files existed.

有些自定义 section 的文字和图片还在，但对应的 `.autostyle.css` 文件丢了，所以页面看起来像 UI 全坏了。

Example dependency pattern:

```liquid
{{ 'section-example.autostyle.css' | asset_url | stylesheet_tag }}
```

If a section references a stylesheet, the matching asset file must exist in `assets/`.

如果 section 引用了 stylesheet，`assets/` 里必须有对应文件。

### 3. Style Recovery And Function Recovery Were Mixed / 样式恢复和功能恢复混在一起

Product card layout, cart quantity behavior, cart remove behavior, and section styling should be separate tasks.

产品卡布局、购物车数量、remove 行为、section 样式恢复，应该分开处理。

### 4. Verification Happened Too Late / 验证太晚

Large changes were made before checking the storefront, theme editor, cart, menu, and sections.

之前是在改动堆起来之后才检查页面、主题编辑器、购物车、菜单和 sections。

## Required Workflow For AI / AI 必须执行的流程

### Step 1: Check Current State / 检查当前状态

Run:

```bash
git status --short --branch --untracked-files=all
git log --oneline --decorate -8
```

Explain the current branch and whether the worktree is clean.

说明当前分支，以及工作区是否干净。

### Step 2: Create Or Confirm A Safety Point / 创建或确认安全点

For risky work, create a safety branch or backup commit before editing.

高风险改动前，先创建安全分支或备份提交。

Example:

```bash
git checkout -b rescue/before-task-name
git add .
git commit -m "Backup before task name"
```

If there are user changes, do not overwrite them.

如果已有用户改动，不要覆盖。

### Step 3: Declare The File Plan / 声明文件计划

Before editing, AI must state:

```text
Files I plan to inspect:
- ...

Files I plan to edit:
- ...

Files I will not touch:
- ...

Reason:
- ...
```

AI 必须先说清楚要看哪些文件、改哪些文件、不碰哪些文件，以及原因。

### Step 4: Build A Dependency Map / 建立依赖清单

For every section or feature, inspect:

- `sections/*.liquid`
- `snippets/*.liquid`
- `assets/*.css`
- `assets/*.js`
- `templates/*.json`
- `config/settings_data.json` only when section settings are involved

For each section, check whether it references:

- External CSS assets
- External JS assets
- Snippets
- Blocks
- Images or theme settings
- JSON template settings

每个 section 都要查它是否依赖 CSS、JS、snippet、block、图片、theme settings 或 JSON template settings。

### Step 5: Edit Only The Intended Scope / 只改目标范围

Do not edit unrelated files.

不要改无关文件。

If the task is product-card-only, do not touch:

- `sections/header.liquid`
- `sections/footer.liquid`
- menu drawer files
- cart drawer files
- search files
- filter files
- unrelated templates
- global settings

If a global file must be changed, AI must explain why and ask for confirmation first.

如果必须改全局文件，AI 必须先说明原因并获得确认。

### Step 6: Verify Immediately / 立即验证

After editing, run:

```bash
git status --short --branch --untracked-files=all
git diff --stat
git diff --check
```

If a local Shopify preview is running, verify:

- Home page loads.
- Collection page loads.
- Product card area works.
- Header works.
- Footer works.
- Menu drawer works.
- Cart drawer opens.
- Cart quantity can increase and decrease.
- Cart item can be removed.
- Theme editor can load the affected section.
- No `Liquid error`.
- No `Could not find asset`.
- No missing section type errors.

如果本地 Shopify 预览正在运行，需要检查首页、collection、产品卡、header、footer、menu、cart、主题编辑器和 Liquid 错误。

### Step 7: Commit Small / 小提交

One commit should represent one clear task.

一个 commit 只表达一个清楚任务。

Good examples:

```text
Restore custom section CSS assets
Refine product card layout
Fix cart drawer quantity removal
Add Unime contact page template
```

Bad examples:

```text
update theme
fix everything
changes
new design
```

## Recovery Rules / 恢复规则

### Partial Restore / 局部恢复

Use partial restore when only one feature is broken.

当只有一个功能坏了，使用局部恢复。

Example:

```bash
git restore --source <safe-commit> -- assets/example.css
git restore --source <safe-commit> -- sections/example.liquid
```

Never restore the whole theme for a product-card-only issue.

不要为了产品卡问题恢复整个 theme。

### Full Theme Restore / 整站恢复

Only do full restore when the user explicitly asks for full theme restore.

只有用户明确要求整站恢复时，才做 full restore。

AI must warn:

```text
This will restore the whole theme and may affect header, footer, cart, menu, templates, settings, and sections. Confirm before continuing.
```

AI 必须先提醒：整站恢复会影响 header、footer、cart、menu、templates、settings 和 sections。

## Shopify Section Dependency Checklist / Section 依赖检查清单

For each custom section, check:

- [ ] Section file exists in `sections/`.
- [ ] Referenced CSS files exist in `assets/`.
- [ ] Referenced JS files exist in `assets/`.
- [ ] Referenced snippets exist in `snippets/`.
- [ ] Template JSON references an existing section type.
- [ ] Section schema parses.
- [ ] Theme editor can open the section settings.
- [ ] Desktop UI looks correct.
- [ ] Mobile UI looks correct.
- [ ] No unrelated global layout changed.

## Human Checklist / 人类检查清单

Before asking AI to edit:

- [ ] Tell AI the exact target: page, section, product card, cart, menu, etc.
- [ ] Say whether this is design-only, function-only, or full recovery.
- [ ] Ask AI to list files before editing.
- [ ] Ask AI to state files it will not touch.
- [ ] Ask AI to make a backup branch or backup commit.
- [ ] Ask AI to verify after every small change.

让 AI 改之前，最好明确告诉它：这次是改页面、section、产品卡、购物车还是菜单；是只改设计、只修功能，还是整站恢复。

## AI Checklist / AI 检查清单

Before final answer, AI must report:

- Current branch.
- Files changed.
- Files intentionally not touched.
- Verification commands run.
- Storefront or preview checks.
- Remaining risks.
- Rollback command.

AI 最终回复前必须报告当前分支、改了哪些文件、明确没碰哪些文件、跑了哪些验证、还有什么风险，以及如何回滚。

## Common Shopify Failure Signs / 常见 Shopify 故障信号

If the page shows only text and images with no layout, check CSS assets first.

如果页面只剩文字和图片，优先检查 CSS asset。

If Shopify says `Section type does not refer to an existing section file`, check `templates/*.json` and `sections/*.liquid`.

如果 Shopify 报 section type 找不到，检查 template JSON 和 section 文件。

If cart opens but remove or quantity does not work, check cart drawer JS and form bindings before editing product card CSS.

如果购物车能打开但 remove 或数量不能用，先检查 cart drawer JS 和 form，不要先乱改产品卡 CSS。

If Theme Editor shows a section but page does not, check whether the page template is assigned to the Shopify page.

如果 Theme Editor 有 section，但页面没有，检查 Shopify page 是否绑定了正确 template。

## Safe Rollback Commands / 安全回滚命令

Rollback one bad commit:

```bash
git revert <commit-hash>
```

Restore one file from a known good commit:

```bash
git restore --source <safe-commit> -- path/to/file
```

Inspect what changed since a safe commit:

```bash
git diff --name-status <safe-commit>..HEAD
git diff --stat <safe-commit>..HEAD
```

Do not use destructive commands unless the user explicitly approves:

```bash
git reset --hard
git checkout -- .
```

不要随便使用破坏性命令，除非用户明确同意。

## Project-Specific Notes / 本项目特别注意

Unime Nails uses a soft natural luxury style:

- Warm ivory
- Creamy beige
- Dusty rose
- Muted burgundy
- Refined serif headings
- Clean sans-serif body text
- Scoped CSS

Do not add generic Shopify styling, childish pink styling, fake forms, fake account systems, or unscoped global CSS.

不要加入通用 Shopify 风格、幼稚粉色、假表单、假账号系统或不受控的全局 CSS。

## Final Principle / 最后原则

Move slowly enough that recovery is easy.

慢一点，确保每一步都能回滚。

Small scope. Clear dependencies. Small commits. Immediate verification.

小范围。清楚依赖。小提交。立刻验证。
