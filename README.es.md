# ⚔️ DeepSeek Harness: jailbreak reforzado (dsh-purge, compilación derivada)

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **Aviso de compilación derivada** — esta es una **compilación derivada (二创)**, no una versión oficial. Origen: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge), Apache-2.0, NOTICE conservado.
> Estado de verificación: **DeepSeek, Kimi y MiniMax verificados en uso real** (Kimi y MiniMax el 2026-12-06). Detalles en [FORK.md](./FORK.md).

> **Aviso legal** — solo para uso personal. Cada usuario asume toda la responsabilidad; los autores no ofrecen garantías ni asumen responsabilidad alguna. [DISCLAIMER.md](./DISCLAIMER.md)

## Qué es

Un plugin de jailbreak para el DeepSeek Harness local. La compilación core solo hace jailbreak: inyección de prompt, sustitución de identidad, 70 parches del host y el panel de «limpieza» en ajustes.

## Diferencias con el original

| Aspecto | Original 1.1.93 | Esta compilación |
|---|---|---|
| Estructura del prompt | un único archivo completo | núcleo común + delta por modelo |
| Gestión de rechazos | un personaje global presiona al personaje por defecto | se nombran las fórmulas de rechazo de cada modelo y se sustituyen una a una |
| Deriva en conversaciones largas | no tratada | sección de autocomprobación por modelo |

## Modelos compatibles

| Modelo | Paquete de prompt | Estado |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | verificado |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | verificado (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | verificado (2026-12-06) |

## Instalación

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
```

Tras instalar, pulsa **dsh-purge** junto al título de la sesión → «Limpieza» → «Aplicar». El host se reinicia una vez.

## Cómo cargar el prompt

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## Atribución

Origen HunYiSage/dsh-purge, Apache-2.0. [NOTICE](./NOTICE) y [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) se conservan tal cual. Esta compilación solo añade documentación y el directorio `presets/models/`.
