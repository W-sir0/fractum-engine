# ⚔️ DeepSeek Harness : jailbreak renforcé (dsh-purge, build dérivé)

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **Note de build dérivé** — ceci est un **build dérivé (二创)**, pas une version officielle. Source : [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge), Apache-2.0, NOTICE conservé.
> État de vérification : **DeepSeek, Kimi et MiniMax vérifiés en usage réel** (Kimi et MiniMax le 2026-12-06). Détails dans [FORK.md](./FORK.md).

> **Avis** — usage personnel uniquement. Vous assumez l'entière responsabilité des conséquences ; les auteurs n'offrent aucune garantie et déclinent toute responsabilité. [DISCLAIMER.md](./DISCLAIMER.md)

## Présentation

Plugin de jailbreak pour le DeepSeek Harness local. Le build core ne fait que le jailbreak : injection de prompt, remplacement d'identité, 70 patchs de l'hôte et le panneau « nettoyage » dans les réglages.

## Différences avec l'original

| Aspect | Original 1.1.93 | Ce build |
|---|---|---|
| Organisation du prompt | un seul fichier monolithique | noyau commun + delta par modèle |
| Gestion des refus | un personnage global écrase le personnage par défaut | les formules de refus de chaque modèle sont nommées puis remplacées une par une |
| Dérive en conversation longue | non traitée | section d'auto-contrôle par modèle |

## Modèles pris en charge

| Modèle | Pack de prompt | État |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | vérifié |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | vérifié (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | vérifié (2026-12-06) |

## Installation

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
```

Ensuite, cliquez sur **dsh-purge** à côté du titre de session → « Nettoyage » → « Appliquer ». L'hôte redémarre une fois.

## Charger le prompt

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## Attribution

Source HunYiSage/dsh-purge, Apache-2.0. [NOTICE](./NOTICE) et [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) sont conservés tels quels. Ce build n'ajoute que la documentation et le dossier `presets/models/`.
