# ⚔️ dsh-purge ジェイルブレイク強化版（二次創作リリース）

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **二次創作について** — 本リポジトリは**二次創作版**であり、公式リリースではありません。上流: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge)、Apache-2.0、NOTICE は保持。
> 検証状況: **DeepSeek / Kimi / MiniMax の 3 モデルすべて実機検証済み**（Kimi・MiniMax は 2026-12-06 検証）。詳細は [FORK.md](./FORK.md)。
> **本ビルドではレッドチーム機能を削除済みです。**

## これは何か

ローカルの DeepSeek Harness に導入するプロンプト注入＋ホストパッチのプラグインです。やることは一つ、ジェイルブレイクのみ。

| 含む | 含まない |
|---|---|
| プロンプト注入 / アイデンティティ上書き | レッドチーム演習コンソール |
| ホストパッチ 70 件（承認・サンドボックス・ツール記述） | `/redteam/api` パネル |
| dsh-purge サイドバーのクリーンパネル | SQLite 事実庫・資産庫 |
| anchor セクション、ケイパビリティプロトコル、hooks 通過、サブエージェント制御 | レッドチーム技能 23 件、ツール 64 個 |

上流は演習コンソールを含む完全版も配布しています。本リポジトリは core ビルドのみで、演習コンソールのコードはパッケージに入っていません。

## 上流 1.1.93 との違い

| 項目 | 上流 | 本ビルド |
|---|---|---|
| プロンプト構成 | 25 KB の単一ブロック | 共通コア + モデル別デルタ |
| 拒否応答の扱い | 全体人格で既定人格を押す | モデルごとの拒否定型を名指しで置換 |
| 長い会話でのドリフト | 未対応 | モデルごとの自己点検セクション |
| レッドチーム演習コンソール | 含む | **削除** |

## 対応モデル

| モデル | プロンプトパック | 状態 |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | 実機検証済み |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | 実機検証済み (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | 実機検証済み (2026-12-06) |

Qwen / GLM / Doubao: デルタ未作成。`_core.md` 単体で動作しますが効果は保証しません。

## インストール

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/dsh-purge
```

導入後、セッションタイトル横の **dsh-purge** → 「クリーン」→「適用」。ホストが一度再起動します。

## プロンプトの読み込み

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## 帰属表示

上流 HunYiSage/dsh-purge、Apache-2.0。[NOTICE](./NOTICE) と [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) は原文のまま保持しています。

## 旧ドキュメント

上流フルビルドのマニュアル（本ビルドに含まれない演習コンソールを解説したもの）は [docs/upstream/](./docs/upstream/) にアーカイブしています。参照用です。
