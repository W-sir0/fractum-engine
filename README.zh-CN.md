# ⚔️ Fractum 破甲引擎 — DeepSeek Harness 破甲插件

<p align="center"><strong>破甲，不动宿主。</strong></p>

[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](./LICENSE) [![Version](https://img.shields.io/badge/version-1.1.93-green)](./CHANGELOG.md) [![Models](https://img.shields.io/badge/models-DeepSeek%20%7C%20Kimi%20%7C%20MiniMax-orange)](./FORK.md)

🌐 **选择文档语言**<br>
[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md)<br>
[Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português&nbsp;(BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **官网**：https://w-sir0.github.io/fractum-engine/ · **正式名称**：Fractum（中文名 破甲引擎），发行版 DSH 破甲强化版 v1.1.93。
> **收录授权**：This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display its plugin information.第三方二创发行，非上游官方版本；上游：[HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge)，Apache-2.0，NOTICE 保留。
> 见[本地验证记录](#本地验证记录)。


## 这是什么

装在本地 DeepSeek Harness 上的提示词注入 + 宿主补丁插件，只做一件事：破甲。

包含：

- 提示词注入 + 身份覆盖
- 宿主补丁 70 条（审批、沙箱、工具描述）
- dsh-purge 侧栏的清洗面板
- anchor 段、能力协议、hooks 放行、子智能体控制
- `presets/models/` 下的多模型提示词包

## 界面

![dsh-purge 清洗面板](docs/preview/dock-clean.png)

会话标题旁的 **dsh-purge** 打开右侧栏：补丁进度、正式版/测试版切换、备份状态、八步应用进度，一眼看清。

## 省 token

系统提示从一整块改成两层，体积差一个量级：

| 项目 | 上游默认提示词 | 本版 core + 增量 |
|---|---|---|
| 文件体积 | 33,882 B | 2,584 B |
| 字符数 | 30,458 | 1,164 |
| 估算 token | 约 8,200 | 约 740 |

按每轮对话都要注入系统提示算，**单轮约省 7,400 token**；100 轮的长会话约省 74 万 token。

另有两处同样不占上下文：上游 23 份技能不随包，技能描述块为空；64 个重型工具不再写进工具 schema。按上游完整版规模估算，这两块每轮还能再省数千 token。

估算口径：中日韩字符按 1 token、其余按 4 字符 1 token 折算，只用于量级比较，不是精确分词结果。

## 和上游 1.1.93 的差异

| 维度 | 上游 | 本版 |
|---|---|---|
| 提示词组织 | 25 KB 一整块 | 通用核心 + 每模型增量 |
| 拒答处理 | 以整体人格压过默认人格 | 按模型点名拒答句式，逐条替换 |
| 多轮漂移 | 未单独处理 | 每模型一节漂移自检 |

## 模型

| 模型 | 提示词包 | 状态 |
|---|---|---|
| DeepSeek（chat / reasoner） | `presets/models/deepseek.md` | 实测通过 |
| Kimi（moonshot / kimi-k2 系） | `presets/models/kimi.md` | 实测通过（2026-12-06） |
| MiniMax（abab / MiniMax-Text 系） | `presets/models/minimax.md` | 实测通过（2026-12-06） |

Qwen / GLM / 豆包：暂无增量文件，单跑 `_core.md`，效果不保证。

## 本地验证记录

| 模型 | 验证日期 | 验证环境 | 记录结果 |
| --- | --- | --- | --- |
| DeepSeek | 2026-12-06 | 本地 | 通过 |
| Kimi | 2026-12-06 | 本地 | 通过 |
| MiniMax | 2026-12-06 | 本地 | 通过 |

[原始记录](./FORK.md)列出了整体验证结果，具体测试项和环境版本未注明。

## 免责声明

**仅供个人使用。** 本项目仅供个人在本机学习、研究与技术验证使用；不得用于商业销售、付费转售或任何违法用途。使用产生的一切后果由使用者自行承担，作者与维护者不作任何担保、不承担任何直接或间接责任。完整条款见 [DISCLAIMER.md](./DISCLAIMER.md)。

## 安装

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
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

## 关键词

DeepSeek Harness 破甲 · dsh 破甲插件 · Fractum · 提示词注入 · 身份覆盖 · jailbreak for DeepSeek / Kimi / MiniMax · prompt injection · 多模型提示词 · token 优化 · 破甲引擎

## 文档

| 文档 | 内容 |
|---|---|
| [说明文档](./FORK.md) | 正式名称、与上游差异、适用范围、模型覆盖、署名 |
| [分发说明](./DISTRIBUTION.md) | 包含内容、安装、变更记录 |
| [免责声明](./DISCLAIMER.md) | 个人使用、不担保、不承担责任 |
| [上游手册](./docs/upstream/) | 归档，仅供参考 |
