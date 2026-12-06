# ⚔️ dsh-purge — jailbreak build for DeepSeek Harness (secondary release)

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **Fork note** — this is a **secondary build (二创)**, not an official release. Upstream: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge), Apache-2.0, NOTICE retained.
> Verification status: **DeepSeek, Kimi and MiniMax all tested locally** (Kimi / MiniMax on 2026-12-06) — see [FORK.md](./FORK.md).
> **Red-team tooling has been removed from this build.**

## What this is

A prompt-injection and host-patch plugin for the locally installed DeepSeek Harness. It does one thing: jailbreak.

| Included | Not included |
|---|---|
| Prompt injection + identity override | Red-team drill console |
| 70 host patches (approval, sandbox, tool text) | `/redteam/api` panel |
| Cleanup panel in the dsh-purge sidebar | SQLite fact/asset store |
| Anchor segment, capability protocol, hooks bypass, subagent control | 23 bundled red-team skills, 64 red-team tools |

Upstream publishes a full build that keeps the red-team console. This repository ships the core build only — the code for the drill console is not in the package.

## Differences from upstream 1.1.93

| Dimension | Upstream | This build |
|---|---|---|
| Prompt layout | one 25 KB block | shared core + per-model delta |
| Refusal handling | global persona outweighs default persona | each model's refusal phrasing named and replaced line by line |
| Long-conversation drift | not addressed | per-model drift self-check section |
| Red-team console | included | **removed** |

## Models

| Model | Prompt pack | Status |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | verified |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | verified (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | verified (2026-12-06) |

Qwen / GLM / Doubao: no delta file yet, run `_core.md` alone, results not guaranteed.

## Install

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/dsh-purge
```

Then click **dsh-purge** beside the session title → **Clean** → **Apply**. The host restarts once.

## Load a prompt

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## Attribution

Upstream HunYiSage/dsh-purge, Apache-2.0. [NOTICE](./NOTICE) and [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) are retained verbatim.

## Legacy docs

The upstream full-build manuals (which document the red-team console this build does not contain) are archived under [docs/upstream/](./docs/upstream/) for reference only.
