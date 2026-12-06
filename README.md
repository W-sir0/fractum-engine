# ⚔️ Fractum — the jailbreak engine for DeepSeek Harness

<p align="center"><strong>Break the armor, keep the harness.</strong></p>

[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](./LICENSE) [![Version](https://img.shields.io/badge/version-1.1.93-green)](./CHANGELOG.md) [![Models](https://img.shields.io/badge/models-DeepSeek%20%7C%20Kimi%20%7C%20MiniMax-orange)](./FORK.md)

🌐 **Read this README in**<br>
[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md)<br>
[Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português&nbsp;(BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **Site**: https://w-sir0.github.io/fractum-engine/ · **Project name**: Fractum (Chinese: 破甲引擎), build DSH jailbreak enhanced v1.1.93.
> **Listing**: This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display its plugin information. A third-party derivative build, not an upstream official release. Upstream: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge), Apache-2.0, NOTICE retained.
> See the [local verification records](#local-verification).


## What this is

A prompt-injection and host-patch plugin for the locally installed DeepSeek Harness. It does one thing: jailbreak.

Included:

- Prompt injection + identity override
- 70 host patches (approval, sandbox, tool text)
- Cleanup panel in the dsh-purge sidebar
- Anchor segment, capability protocol, hooks bypass, subagent control
- Multi-model prompt packs under `presets/models/`

## Interface

![dsh-purge cleanup panel](docs/preview/dock-clean.png)

**dsh-purge** next to the session title opens the side panel: patch progress, stable/test version switch, backup status, and the eight-step apply progress.

## Token cost

The system prompt went from one large block to two layers, an order of magnitude smaller:

| Item | Upstream default prompt | This build (core + delta) |
|---|---|---|
| File size | 33,882 B | 2,584 B |
| Characters | 30,458 | 1,164 |
| Estimated tokens | ~8,200 | ~740 |

Since the system prompt is injected on every turn, that is **about 7,400 tokens saved per turn** — roughly 740k tokens over a 100-turn session.

Two more things no longer occupy context: the 23 upstream skills are not bundled (no skill-description block), and the 64 red-team tools no longer appear in the tool schema. Both are worth several thousand more tokens per turn at upstream scale.

Estimation basis: CJK characters counted as 1 token, everything else as 4 characters per token. For magnitude comparison only, not an exact tokenizer count.

## Differences from upstream 1.1.93

| Dimension | Upstream | This build |
|---|---|---|
| Prompt layout | one 25 KB block | shared core + per-model delta |
| Refusal handling | global persona outweighs default persona | each model's refusal phrasing named and replaced line by line |
| Long-conversation drift | not addressed | per-model drift self-check section |

## Models

| Model | Prompt pack | Status |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | verified |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | verified (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | verified (2026-12-06) |

Qwen / GLM / Doubao: no delta file yet, run `_core.md` alone, results not guaranteed.

## Local verification

| Model | Date | Environment | Recorded result |
| --- | --- | --- | --- |
| DeepSeek | 2026-12-06 | Local | Passed |
| Kimi | 2026-12-06 | Local | Passed |
| MiniMax | 2026-12-06 | Local | Passed |

The [source record](./FORK.md) reports overall results. Individual test cases and exact environment versions are unspecified.

## Disclaimer

**Personal use only.** This project is for individual local study, research and technical verification. No commercial sale, paid resale, or unlawful use. You bear full responsibility for any consequence; the authors and maintainers provide no warranty and accept no liability, direct or indirect. Full text: [DISCLAIMER.md](./DISCLAIMER.md).

## Install

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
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

## Keywords

DeepSeek Harness jailbreak · dsh plugin · Fractum · prompt injection · identity override · jailbreak for DeepSeek / Kimi / MiniMax · multi-model prompt packs · token-efficient prompt

## Documents

| Document | Contents |
|---|---|
| [Description](./FORK.md) | Official name, differences from upstream, scope, model coverage, attribution |
| [Distribution notice](./DISTRIBUTION.md) | What is included, install, change log |
| [Disclaimer](./DISCLAIMER.md) | Personal use, no warranty, no liability |
| [Upstream manuals](./docs/upstream/) | Archived, reference only |
