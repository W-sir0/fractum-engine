# ⚔️ DeepSeek Harness: verstärkter Jailbreak (dsh-purge, abgeleiteter Build)

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **Hinweis zum abgeleiteten Build** — dies ist ein **abgeleiteter Build (二创)**, keine offizielle Version. Ursprung: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge), Apache-2.0, NOTICE beibehalten.
> Prüfstatus: **DeepSeek, Kimi und MiniMax im Praxiseinsatz geprüft** (Kimi und MiniMax am 2026-12-06). Details in [FORK.md](./FORK.md).

> **Haftungsausschluss** — nur für den persönlichen Gebrauch. Die Folgen trägt der Nutzer; Autoren und Maintainer übernehmen keine Haftung. [DISCLAIMER.md](./DISCLAIMER.md)

## Was das ist

Ein Jailbreak-Plugin für den lokalen DeepSeek Harness. Der core-Build macht ausschließlich Jailbreak: Prompt-Injection, Identitäts-Überschreibung, 70 Host-Patches und das „Bereinigungs"-Panel in den Einstellungen.

## Unterschiede zum Original

| Aspekt | Original 1.1.93 | Dieser Build |
|---|---|---|
| Prompt-Aufbau | eine einzige große Datei | gemeinsamer Kern + Delta je Modell |
| Umgang mit Ablehnungen | globale Persona drückt die Standard-Persona | Ablehnungsformeln je Modell benannt und einzeln ersetzt |
| Drift im langen Dialog | nicht behandelt | Selbstprüfungs-Abschnitt je Modell |

## Unterstützte Modelle

| Modell | Prompt-Paket | Status |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | geprüft |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | geprüft (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | geprüft (2026-12-06) |

## Installation

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
```

Danach neben dem Sitzungstitel auf **dsh-purge** klicken → „Bereinigung" → „Anwenden". Der Host startet einmal neu.

## Prompt laden

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## Namensnennung

Ursprung HunYiSage/dsh-purge, Apache-2.0. [NOTICE](./NOTICE) und [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) bleiben unverändert. Dieser Build ergänzt nur Dokumentation und `presets/models/`.
