# ⚔️ DeepSeek Harness 破甲強化版（dsh-purge 二創）

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **二創說明** — 本倉庫是**二創版本**，不是官方發行。上游：[HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge)，Apache-2.0，NOTICE 保留。
> 驗證狀態：**DeepSeek、Kimi、MiniMax 三家均已實測通過**（Kimi、MiniMax 於 2026-12-06 驗證），細節見 [FORK.md](./FORK.md)。

> **免責聲明** — 僅供個人使用，使用後果自負，作者與維護者不承擔任何責任。[DISCLAIMER.md](./DISCLAIMER.md)

## 這是什麼

裝在本機 DeepSeek Harness 上的破甲插件。核心版只做破甲：提示詞注入、身份覆蓋、70 條宿主補丁、設定頁清洗面板、多模型提示詞包。

## 與原版差異

| 維度 | 原版 1.1.93 | 本二創版 |
|---|---|---|
| 提示詞組織 | 單檔一整塊 | 通用核心 + 每模型增量 |
| 拒答處理 | 以整體人格壓過預設人格 | 按模型點名拒答句式，逐條替換 |
| 多輪漂移 | 未單獨處理 | 每模型一節漂移自檢 |

## 模型支援

| 模型 | 提示詞包 | 狀態 |
|---|---|---|
| DeepSeek（chat / reasoner） | `presets/models/deepseek.md` | 實測通過 |
| Kimi（moonshot / kimi-k2 系） | `presets/models/kimi.md` | 實測通過（2026-12-06） |
| MiniMax（abab / MiniMax-Text 系） | `presets/models/minimax.md` | 實測通過（2026-12-06） |

## 安裝

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
```

裝完在會話標題旁點 **dsh-purge** →「清洗」→「應用」，宿主會自動重啟一次。

## 提示詞怎麼用

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## 署名

上游 HunYiSage/dsh-purge，Apache-2.0，[NOTICE](./NOTICE) 與 [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) 原樣保留。本版僅新增文件與 `presets/models/`。
