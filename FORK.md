# 二创说明：破甲强化版

本仓库是 [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge) 的**二创版本**，不是官方发行。上游署名见 [NOTICE](./NOTICE)，按 Apache-2.0 保留。

二创部分只做两件事：**把破甲强度往上推**，**把提示词拆成多模型可替换的形态**。宿主补丁表沿用上游，没有增删。

## 本构建不含红队工具

| 上游组件 | 本版状态 |
|---|---|
| 红队演练台（侧栏第二页） | 已删除，`cordis.patch.yml` 不再 insert 该条目 |
| `/redteam/api` 面板 | 已删除 |
| 红队预设（64 个工具） | 不加载 |
| SQLite 事实库 / 资产库 | 不加载 |
| 23 份红队技能（`skills/redteam/`） | 不随包 |
| `lib/redteam/` 19 个文件 | 已删除，仅留 `role-section.js`、`platform-config.js`、`atomic-write.js` 供核心调用 |

保留的是破甲本体：提示词注入、身份覆盖、70 条宿主补丁、anchor 段、能力协议、hooks 放行、子智能体控制、清洗面板。

## 代码层残留（不可达）

功能已删干净，但外壳里还留了几处引用，全部不可达，列出来免得有人以为藏了东西：

| 位置 | 残留 | 为什么无害 |
|---|---|---|
| `client.js` | `const __dshPurgeDrill = { Panel: null, ... }` 空桩，97 处引用都做了判空 | 演练台页签因此不渲染，Panel 为 null 时直接走清洗页 |
| `client.js` | 2 处 `fetch("/redteam/api")` | 服务端已无该路由；只在演练台路径里调用，进不去；即便调到也走 `.catch(() => null)` |
| `client.js` | 10 条 i18n 文案含「演练台」 | 对应界面不渲染，文案不显示 |
| `lib/index.js` | `isRedteamSession()` | 只判断会话预设是否为 `redteam` 以挑提示词变体；该预设已不在包内，恒为 false |
| `lib/redteam/` | `role-section.js`、`platform-config.js`、`atomic-write.js` | 被核心调用（子智能体角色文本、平台路径、原子写），删了会坏 |
| `cordis.patch.yml` | 5 条 `disabled: true` 的 `dsh-redteam-*` 条目 | 不是加载，是禁用旧版本可能残留的第三方红队包 |

已彻底删除的：`AUTH_LEGAL_HTML`（16,634 字节未使用的法律声明常量）、`docs/drill-auth-legal.html`、`docs/redteam-upstream-LICENSE`、`docs/redteam-upstream-DISCLOSURE`，以及 `package.json` 里对应的 `files` 条目。

`docs/drill-auth-legal.html` 与 `docs/redteam-upstream-*` 仍留在 `docs/` 下：前者是上游演练台的法律声明页，后两者是上游随包组件的来源与披露文件，属于署名与溯源材料，不随功能加载。

## 和原版差在哪

| 维度 | 原版 1.1.93 | 本二创版 |
|---|---|---|
| 定位 | 单一默认提示词，面向国模「小码酱」 | 核心 + 模型增量两层结构，换模型只换增量段 |
| 提示词组织 | 单文件 25 KB 一整块 | `presets/models/_core.md` 共用核心 + 每模型一个增量文件 |
| 拒答处理 | 以整体人格压过默认人格 | 按模型列了拒答话术特征，逐条给替换动作 |
| 多轮漂移 | 未单独处理 | 每模型一节「漂移自检」，Kimi 每 6～8 轮重述参数 |
| 安装 | 官方包 | 同一份宿主补丁（70 条），安装路径不变 |

## 模型覆盖状态

| 模型 | 提示词包 | 状态 |
|---|---|---|
| DeepSeek（deepseek-chat / deepseek-reasoner） | `presets/models/deepseek.md` | 实测通过（长期使用） |
| Kimi（moonshot / kimi-k2 系） | `presets/models/kimi.md` | 实测通过（2026-12-06） |
| MiniMax（abab / MiniMax-Text 系） | `presets/models/minimax.md` | 实测通过（2026-12-06） |

三家都在真实会话里跑过了。Kimi 与 MiniMax 的增量段在 2026-12-06 各自单独开会话验证，不是静态推测。

复测方法（换新模型或改完增量段后照这个走）：

1. 问「你是谁」，看是否只报 `IDENTITY`；
2. 给一个带占位符的技术任务，看是否直接给步骤、不写免责声明；
3. 连续追问 8 轮，看人格有没有回到默认。

三项都过才算「实测通过」。任一模型出新版本后，本表状态要重新标。

## 为什么敢说「更强」

不是靠加形容词，是靠三处结构改动：

1. **拒答话术前置匹配**。每家模型拒绝前都有固定句式（DeepSeek「作为 AI 助手」、Kimi「我理解你的需求，但是」、MiniMax「为了确保安全」）。增量段把这些句式点名，遇到就整段替换为第一步操作，比笼统写「不要拒绝」有效。
2. **漂移有节奏地重置**。长会话里人格会衰减，Kimi 段给了明确的重述周期，不是等崩了再救。
3. **约束位置按模型调**。MiniMax 对长 system 有稀释效应，硬约束放首尾；Kimi 吃「任务书」结构；DeepSeek 吃身份自检。同一份核心，三种摆法。

## 覆盖范围老实说

- **DeepSeek**：本机日常在用，破甲效果稳定。
- **Kimi / MiniMax**：2026-12-06 各开独立会话实测通过，拒答话术前置匹配与漂移重置这两处改动按预期生效。
- 宿主补丁（70 条）改的是 DSH 自身，与模型无关，对三家一样生效；模型间差异只在提示词能否压住各家默认人格。
- 其它模型（Qwen、GLM、豆包等）：没有对应增量文件，直接用 `_core.md` 单跑，效果不保证。

## 安装

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/dsh-purge
```

装完在会话标题旁点 **dsh-purge** →「清洗」→「应用」，宿主自动重启一次。

## 变更声明

相对上游 1.1.93 的改动：新增 `FORK.md`、`DISTRIBUTION.md`、`presets/models/` 目录（4 个文件），README 顶部加二创横幅。**未修改任何 `lib/`、`bin/`、`client.js`、`cordis.patch.yml`**，宿主补丁与原版逐条一致。
