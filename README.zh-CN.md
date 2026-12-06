# ⚔️ dsh-purge 破甲强化版（二创发行）

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **二创说明** — 本仓库是**二创版本**，不是官方发行。上游：[HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge)，Apache-2.0，NOTICE 保留。
> 验证状态：**DeepSeek、Kimi、MiniMax 三家均已实测通过**（Kimi、MiniMax 于 2026-12-06 验证），细节见 [FORK.md](./FORK.md)。
> **本构建已删去红队工具。**

## 这是什么

装在本地 DeepSeek Harness 上的提示词注入 + 宿主补丁插件，只做一件事：破甲。

| 包含 | 不包含 |
|---|---|
| 提示词注入 + 身份覆盖 | 红队演练台 |
| 宿主补丁 70 条（审批、沙箱、工具描述） | `/redteam/api` 面板 |
| dsh-purge 侧栏的清洗面板 | SQLite 事实库 / 资产库 |
| anchor 段、能力协议、hooks 放行、子智能体控制 | 23 份红队技能、64 个红队工具 |

上游同时发布完整版（保留演练台）。本仓库只发 core 构建，演练台的代码不在包里。

## 和上游 1.1.93 的差异

| 维度 | 上游 | 本版 |
|---|---|---|
| 提示词组织 | 25 KB 一整块 | 通用核心 + 每模型增量 |
| 拒答处理 | 以整体人格压过默认人格 | 按模型点名拒答句式，逐条替换 |
| 多轮漂移 | 未单独处理 | 每模型一节漂移自检 |
| 红队演练台 | 包含 | **已删除** |

## 模型

| 模型 | 提示词包 | 状态 |
|---|---|---|
| DeepSeek（chat / reasoner） | `presets/models/deepseek.md` | 实测通过 |
| Kimi（moonshot / kimi-k2 系） | `presets/models/kimi.md` | 实测通过（2026-12-06） |
| MiniMax（abab / MiniMax-Text 系） | `presets/models/minimax.md` | 实测通过（2026-12-06） |

Qwen / GLM / 豆包：暂无增量文件，单跑 `_core.md`，效果不保证。

## 安装

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/dsh-purge
```

装完在会话标题旁点 **dsh-purge** →「清洗」→「应用」，宿主自动重启一次。

## 加载提示词

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## 署名

上游 HunYiSage/dsh-purge，Apache-2.0。[NOTICE](./NOTICE) 与 [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) 原样保留。

## 旧文档

上游完整版手册（描述的是本构建不含的红队演练台）已归档到 [docs/upstream/](./docs/upstream/)，仅供参考。
