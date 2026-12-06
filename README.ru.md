# ⚔️ DeepSeek Harness: усиленный джейлбрейк (dsh-purge, вторичная сборка)

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **О вторичной сборке** — это **вторичная сборка (二创)**, а не официальный релиз. Оригинал: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge), Apache-2.0, NOTICE сохранён.
> Статус проверки: **DeepSeek, Kimi и MiniMax проверены на практике** (Kimi и MiniMax — 2026-12-06). Подробности в [FORK.md](./FORK.md).

> **Отказ от ответственности** — только для личного использования. Ответственность за последствия несёт пользователь; авторы и сопровождающие не несут никакой ответственности. [DISCLAIMER.md](./DISCLAIMER.md)

## Что это

Плагин джейлбрейка для локального DeepSeek Harness. Сборка core занимается только джейлбрейком: инъекция промпта, подмена личности, 70 патчей хоста, панель «очистки» в настройках. 

## Отличия от оригинала

| Параметр | Оригинал 1.1.93 | Эта сборка |
|---|---|---|
| Структура промпта | один файл целиком | общее ядро + дельта под каждую модель |
| Обработка отказов | общий персонаж давит персонажа по умолчанию | формулы отказа каждой модели названы и заменяются построчно |
| Дрейф в длинном диалоге | отдельно не решался | раздел самопроверки для каждой модели |

## Поддержка моделей

| Модель | Пакет промпта | Статус |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | проверено |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | проверено (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | проверено (2026-12-06) |

## Установка

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
```

После установки нажмите **dsh-purge** рядом с заголовком сессии → «Очистка» → «Применить». Хост перезапустится один раз.

## Как подключить промпт

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## Атрибуция

Оригинал HunYiSage/dsh-purge, Apache-2.0. [NOTICE](./NOTICE) и [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) сохранены без изменений. В этой сборке добавлены только документы и каталог `presets/models/`.
