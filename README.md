# Shopify Project / Shopify 项目工作区

> A bilingual workspace for Shopify front-end learning, real project organisation, reusable section documentation, AI-assisted development, and junior developer portfolio preparation.  
> 一个用于 Shopify 前端学习、真实项目整理、可复用 section 文档、AI 辅助开发和初级开发者作品集准备的中英文工作区。

## Purpose / 项目目的

This repository is used to organise Shopify front-end work in a way that is easy to understand for me, AI agents, future collaborators, and employers.  
这个仓库用于系统整理 Shopify 前端开发内容，让我自己、AI agents、未来协作者和招聘方都能清楚理解项目结构。

It includes:

- Shopify front-end development learning notes / Shopify 前端学习笔记
- Real Shopify project documentation / 真实 Shopify 项目文档
- Reusable Shopify section library / 可复用 Shopify Section Library
- AI-assisted development workflow / AI 辅助开发流程
- Portfolio, CV, and interview preparation / 作品集、简历和面试准备

## Current Status / 当前状态

This repository is in the organisation and documentation phase. Existing Shopify theme files are not being rewritten in this setup task.  
当前仓库处于结构整理和文档搭建阶段。本次任务不会重写现有 Shopify theme 生产代码。

AI is used to support planning, documentation, code review, debugging, and learning notes. Final code should always be reviewed, tested, and understood before being treated as portfolio-ready.  
AI 用于辅助规划、文档、代码 review、debug 和学习笔记。任何最终代码都应该经过人工理解、检查和测试后，才能作为作品集内容。

## Repository Structure / 仓库结构

```text
.
├── .ai/                         # AI agent rules and task templates / AI 工作规则和任务模板
├── .github/                     # GitHub issue and PR templates / GitHub 模板
├── ai-governance/               # AI safety rules and incident reviews / AI 安全准则和操作复盘
├── docs/                        # Repo and Shopify workflow docs / 仓库和 Shopify 工作流文档
├── projects/                    # Real Shopify project notes / 真实 Shopify 项目笔记
├── shopify-section-library/     # Reusable section documentation / 可复用 section 文档
├── portfolio-materials/         # Case studies, CV bullets, screenshots / 作品集材料
├── sections/                    # Existing Shopify theme sections / 当前 theme section 文件
├── snippets/                    # Existing Shopify snippets / 当前 theme snippets
├── assets/                      # Existing CSS, JS, images, SVGs / 当前资源文件
└── templates/                   # Existing Shopify JSON templates / 当前 Shopify JSON 模板
```

## How To Use This Repo / 如何使用

1. Keep real Shopify theme work in the theme folders such as `sections/`, `snippets/`, `assets/`, and `templates/`.  
   真实 Shopify theme 工作保留在 `sections/`、`snippets/`、`assets/`、`templates/` 等文件夹中。

2. Document real project context in `projects/`.  
   在 `projects/` 中记录真实项目背景。

3. Document reusable section ideas in `shopify-section-library/sections/`.  
   在 `shopify-section-library/sections/` 中整理可复用 section。

4. Put screenshots, CV bullets, interview notes, and case studies in `portfolio-materials/`.  
   把截图、简历 bullet、面试笔记和 case study 放进 `portfolio-materials/`。

5. Use `.ai/` and `docs/` before asking AI to make larger changes.  
   在让 AI 做较大改动前，先参考 `.ai/` 和 `docs/`。

## Responsible AI Workflow / 负责任的 AI 使用方式

- Read `ai-governance/` before any risky Shopify theme work.
  在进行高风险 Shopify theme 工作前，先阅读 `ai-governance/`。

- AI may help with planning, documentation, debugging, and code review.  
  AI 可以帮助规划、文档、debug 和代码 review。

- AI should not delete existing work or rewrite production theme files unless clearly requested.  
  除非明确要求，AI 不应该删除现有内容或重写生产 theme 文件。

- AI-generated code must be reviewed and tested before being considered finished.  
  AI 生成的代码必须经过 review 和测试后才能视为完成。

- Do not include secrets, customer data, private tokens, or unverified live claims.  
  不要包含 secrets、客户数据、私人 token 或未经验证的线上成果。

## Screenshots / 截图

Current Theme Editor section-list screenshots are stored in:

- `portfolio-materials/screenshots/theme-editor-section-list-1.png`
- `portfolio-materials/screenshots/theme-editor-section-list-2.png`

These screenshots show existing custom sections and page sections. They are evidence of current project scope, not final portfolio previews yet.  
这些截图展示当前已有的自定义 sections 和页面 sections，是项目范围证据，但还不是最终作品集展示图。

## Next Steps / 下一步

- Add section-level preview screenshots for each major section.  
  为每个重点 section 添加真实效果截图。

- Add cleaned reusable code only when a section is ready.  
  只有当 section 整理完成后，再添加干净的可复用代码。

- Run Shopify checks before treating any section as portfolio-ready.  
  在把 section 放进作品集前，先运行 Shopify 检查。

- Create PRs with screenshots, manual testing notes, and accessibility notes.  
  创建 PR 时附上截图、人工测试记录和无障碍说明。
