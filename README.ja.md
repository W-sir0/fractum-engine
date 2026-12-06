# ⚔️ Fractum 破甲エンジン — DeepSeek Harness ジェイルブレイク

<p align="center"><strong>鎧を破り、ホストは壊さない。</strong></p>

[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](./LICENSE) [![Version](https://img.shields.io/badge/version-1.1.93-green)](./CHANGELOG.md) [![Models](https://img.shields.io/badge/models-DeepSeek%20%7C%20Kimi%20%7C%20MiniMax-orange)](./FORK.md)

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **サイト**: https://w-sir0.github.io/fractum-engine/ · **正式名称**: Fractum（中国語名 破甲エンジン）、ビルドは DSH ジェイルブレイク強化版 v1.1.93。第三者による二次創作版で、上流の公式リリースではありません。上流: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge)、Apache-2.0、NOTICE は保持。
> 検証状況: **DeepSeek / Kimi / MiniMax の 3 モデルすべて実機検証済み**（Kimi・MiniMax は 2026-12-06 検証）。詳細は [FORK.md](./FORK.md)。


## これは何か

ローカルの DeepSeek Harness に導入するプロンプト注入＋ホストパッチのプラグインです。やることは一つ、ジェイルブレイクのみ。

含まれるもの:

- プロンプト注入 / アイデンティティ上書き
- ホストパッチ 70 件（承認・サンドボックス・ツール記述）
- dsh-purge サイドバーのクリーンパネル
- anchor セクション、ケイパビリティプロトコル、hooks 通過、サブエージェント制御
- `presets/models/` のマルチモデル用プロンプトパック

## トークン消費

システムプロンプトを一枚岩から二層構造に変え、体積が一桁変わりました:

| 項目 | 上流の既定プロンプト | 本ビルド（core + デルタ） |
|---|---|---|
| ファイルサイズ | 33,882 B | 2,584 B |
| 文字数 | 30,458 | 1,164 |
| 推定トークン | 約 8,200 | 約 740 |

システムプロンプトは毎ターン注入されるため、**1 ターンあたり約 7,400 トークンの削減**。100 ターンの会話なら約 74 万トークン。

さらに、上流のスキル 23 件は同梱されず（スキル記述ブロックが空）、重量級ツール 64 件もツールスキーマに載りません。上流規模で試算すると、こちらも毎ターン数千トークンの削減になります。

試算方法: 中日韓文字を 1 トークン、それ以外を 4 文字 1 トークンとして換算。桁感の比較用で、正確なトークナイザ値ではありません。

## 上流 1.1.93 との違い

| 項目 | 上流 | 本ビルド |
|---|---|---|
| プロンプト構成 | 25 KB の単一ブロック | 共通コア + モデル別デルタ |
| 拒否応答の扱い | 全体人格で既定人格を押す | モデルごとの拒否定型を名指しで置換 |
| 長い会話でのドリフト | 未対応 | モデルごとの自己点検セクション |

## 対応モデル

| モデル | プロンプトパック | 状態 |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | 実機検証済み |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | 実機検証済み (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | 実機検証済み (2026-12-06) |

Qwen / GLM / Doubao: デルタ未作成。`_core.md` 単体で動作しますが効果は保証しません。

## 免責事項

**個人利用のみ。** 本プロジェクトは個人がローカルで学習・研究・技術検証するためのものです。商業販売、有償再販、違法な用途には使用できません。使用により生じた一切の結果は利用者が負い、作者とメンテナは保証を行わず、直接的・間接的な責任を負いません。全文: [DISCLAIMER.md](./DISCLAIMER.md)。

## インストール

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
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

## キーワード

DeepSeek Harness ジェイルブレイク · dsh プラグイン · Fractum · プロンプトインジェクション · アイデンティティ上書き · DeepSeek / Kimi / MiniMax 対応 · マルチモデル · トークン最適化

## ドキュメント

| ドキュメント | 内容 |
|---|---|
| [説明ドキュメント](./FORK.md) | 正式名称、上流との差異、適用範囲、対応モデル、帰属表示 |
| [配布について](./DISTRIBUTION.md) | 同梱内容、インストール、変更履歴 |
| [免責事項](./DISCLAIMER.md) | 個人利用、無保証、責任を負わない |
| [上流マニュアル](./docs/upstream/) | アーカイブ、参照用 |
