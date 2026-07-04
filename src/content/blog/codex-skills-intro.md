---
title: "Codex Skills 完全指南：让你的 AI 助手拥有超能力"
description: "详解 Codex Skills 的工作原理、安装方法和实战案例。学会用 Skills 扩展 Codex 的能力边界，打造专属的 AI 工作流。"
date: 2026-07-02
category: skills
tags: ["Codex", "Skills", "Plugin", "Customization"]
---

## 什么是 Skills？

Skills 是 Codex 的扩展机制，相当于给 AI 助手安装「专业技能包」。每个 Skill 是一组特定领域的指令和工具，让 Codex 在特定任务上表现得更专业。

可以把 Skills 理解为：

- **给 AI 的培训手册**：告诉 Codex 在特定场景下该怎么做
- **专业工具箱**：提供针对性的工具和最佳实践
- **知识插件**：注入特定领域的知识和工作流

## 安装 Skills

Codex Skills 可以从多个来源安装。最常用的是通过 `npx skills add` 命令：

```bash
# 安装官方精选 Skills
npx skills add anthropics/skills

# 安装社区 Skills
npx skills add vercel-labs/agent-skills

# 查看已安装的 Skills
npx skills list
```

安装后，Skill 会出现在 Codex 的可用技能列表中，在相关的对话场景下会自动触发。

## 实用的 Skills 推荐

以下是几个我日常高频使用的 Skills：

### frontend-design

来自 `anthropics/skills`，提供专业的前端设计指导。当你让 Codex 做网站或 UI 时，这个 Skill 会确保设计质量。

### vercel-react-best-practices

来自 `vercel-labs/agent-skills`，React 开发的最佳实践集合。包含 Next.js、Server Components、数据获取等现代 React 开发的标准化指导。

### web-design-guidelines

同样来自 Vercel Labs，专注于网页视觉设计，包括布局、层次、留白等设计原则。

## 创建你自己的 Skill

Skills 的本质是一个包含 `SKILL.md` 的目录。你完全可以创建自己的专属 Skill：

```markdown
# My Skill

## When to use
This skill should be used when...

## Instructions
1. Step one...
2. Step two...
```

目录结构：

```
my-custom-skill/
  SKILL.md
  references/
    api-docs.md
  scripts/
    helper.py
```

## Skills 的局限与注意事项

- Skills 是**提示词级别**的指导，不是真正的代码注入
- 过多的 Skill 可能导致上下文膨胀，建议按需安装
- Skills 之间可能存在冲突，注意选择互补而非重叠的 Skill

Skills 大大降低了从「通用 AI」到「专业助手」的门槛，是 Codex 最具扩展性的功能之一。