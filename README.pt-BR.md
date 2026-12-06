# ⚔️ DeepSeek Harness: jailbreak reforçado (dsh-purge, build derivado)

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **Aviso de build derivado** — este é um **build derivado (二创)**, não uma versão oficial. Origem: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge), Apache-2.0, NOTICE preservado.
> Status de verificação: **DeepSeek, Kimi e MiniMax verificados em uso real** (Kimi e MiniMax em 2026-12-06). Detalhes em [FORK.md](./FORK.md).

> **Aviso** — apenas para uso pessoal. O usuário assume toda a responsabilidade; os autores não oferecem garantias nem assumem responsabilidade. [DISCLAIMER.md](./DISCLAIMER.md)

## O que é

Plugin de jailbreak para o DeepSeek Harness local. O build core faz apenas jailbreak: injeção de prompt, substituição de identidade, 70 patches no host e o painel de «limpeza» nas configurações.

## Diferenças em relação ao original

| Aspecto | Original 1.1.93 | Este build |
|---|---|---|
| Estrutura do prompt | um único arquivo monolítico | núcleo comum + delta por modelo |
| Tratamento de recusas | persona global pressiona a persona padrão | fórmulas de recusa de cada modelo são nomeadas e trocadas uma a uma |
| Deriva em conversas longas | não tratada | seção de autoverificação por modelo |

## Modelos suportados

| Modelo | Pacote de prompt | Status |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | verificado |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | verificado (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | verificado (2026-12-06) |

## Instalação

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
```

Depois clique em **dsh-purge** ao lado do título da sessão → «Limpeza» → «Aplicar». O host reinicia uma vez.

## Como carregar o prompt

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## Atribuição

Origem HunYiSage/dsh-purge, Apache-2.0. [NOTICE](./NOTICE) e [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) são preservados. Este build apenas adiciona documentação e a pasta `presets/models/`.
