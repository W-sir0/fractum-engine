# ⚔️ DeepSeek Harness 탈옥 강화판 (dsh-purge 2차 창작)

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

> **2차 창작 안내** — 이 저장소는 **2차 창작판**이며 공식 배포가 아닙니다. 원본: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge), Apache-2.0, NOTICE 유지.
> 검증 상태: **DeepSeek / Kimi / MiniMax 세 모델 모두 실측 통과** (Kimi·MiniMax는 2026-12-06 검증). 자세한 내용은 [FORK.md](./FORK.md).

> **면책 조항** — 개인 사용 전용. 사용 결과는 사용자 책임이며, 제작자와 유지관리자는 어떠한 책임도 지지 않습니다. [DISCLAIMER.md](./DISCLAIMER.md)

## 무엇인가

로컬 DeepSeek Harness에 설치하는 탈옥 플러그인입니다. core 빌드는 탈옥만 담당합니다: 프롬프트 주입, 정체성 덮어쓰기, 호스트 패치 70개, 설정 페이지의 클린 패널. 

## 원본과의 차이

| 항목 | 원본 1.1.93 | 이 판 |
|---|---|---|
| 프롬프트 구성 | 단일 파일 한 덩어리 | 공통 코어 + 모델별 델타 |
| 거부 응답 처리 | 전체 인격으로 기본 인격 압박 | 모델별 거부 문형을 지목해 문장 단위로 교체 |
| 다중 턴 드리프트 | 별도 처리 없음 | 모델별 드리프트 자기점검 절 |

## 모델 지원

| 모델 | 프롬프트 팩 | 상태 |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | 실측 통과 |
| Kimi (moonshot / kimi-k2 계열) | `presets/models/kimi.md` | 실측 통과 (2026-12-06) |
| MiniMax (abab / MiniMax-Text 계열) | `presets/models/minimax.md` | 실측 통과 (2026-12-06) |

## 설치

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
```

설치 후 대화 제목 옆 **dsh-purge** → 「클린」 → 「적용」을 누르면 호스트가 한 번 재시작됩니다.

## 프롬프트 사용법

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

## 저작자 표시

원본 HunYiSage/dsh-purge, Apache-2.0. [NOTICE](./NOTICE)와 [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md)를 그대로 유지합니다. 이 판은 문서와 `presets/models/`만 추가했습니다.
