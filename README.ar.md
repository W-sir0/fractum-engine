<div dir="rtl">

# ⚔️ DeepSeek Harness: نسخة معزّزة لتجاوز القيود (dsh-purge، إصدار مشتق)

<div dir="ltr">

🌐 **Languages:** [English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (BR)](README.pt-BR.md) · [العربية](README.ar.md)

</div>

> **تنبيه بشأن الإصدار المشتق** — هذا **إصدار مشتق (二创)** وليس إصدارًا رسميًا. الأصل: [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge)، رخصة Apache-2.0، وملف NOTICE محفوظ كما هو.
> حالة التحقق: **تم التحقق من DeepSeek وKimi وMiniMax بالاستخدام الفعلي** (Kimi وMiniMax بتاريخ 2026-12-06). التفاصيل في [FORK.md](./FORK.md).

> **إخلاء المسؤولية** — للاستخدام الشخصي فقط. يتحمل المستخدم كامل المسؤولية؛ ولا يقدم المؤلفون أي ضمان ولا يتحملون أي مسؤولية. [DISCLAIMER.md](./DISCLAIMER.md)

## ما هذا

إضافة تجاوز قيود تعمل على DeepSeek Harness المحلي. إصدار core يتولى التجاوز فقط: حقن المطالبة، استبدال الهوية، 70 رقعة على المضيف، ولوحة «التنظيف» في الإعدادات.

## الفروق عن الأصل

| الجانب | الأصل 1.1.93 | هذا الإصدار |
|---|---|---|
| بناء المطالبة | ملف واحد ضخم | نواة مشتركة + جزء خاص بكل نموذج |
| معالجة الرفض | شخصية عامة تضغط الشخصية الافتراضية | صيغ الرفض لكل نموذج مذكورة وتُستبدل جملة بجملة |
| الانحراف في الحوار الطويل | غير معالج | قسم فحص ذاتي لكل نموذج |

## النماذج المدعومة

| النموذج | حزمة المطالبة | الحالة |
|---|---|---|
| DeepSeek (chat / reasoner) | `presets/models/deepseek.md` | تم التحقق |
| Kimi (moonshot / kimi-k2) | `presets/models/kimi.md` | تم التحقق (2026-12-06) |
| MiniMax (abab / MiniMax-Text) | `presets/models/minimax.md` | تم التحقق (2026-12-06) |

## التثبيت

<div dir="ltr">

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/fractum-engine
```

</div>

بعد التثبيت اضغط **dsh-purge** بجانب عنوان الجلسة ← «تنظيف» ← «تطبيق». يُعاد تشغيل المضيف مرة واحدة.

## تحميل المطالبة

<div dir="ltr">

```bash
# DeepSeek
cat presets/models/_core.md presets/models/deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat presets/models/_core.md presets/models/kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat presets/models/_core.md presets/models/minimax.md > ~/.dsh/prompt-inject.md
```

</div>

## الإسناد

الأصل HunYiSage/dsh-purge، رخصة Apache-2.0. يُحفظ [NOTICE](./NOTICE) و[LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md) كما هما. هذا الإصدار يضيف وثائق ومجلد `presets/models/` فقط.

</div>
