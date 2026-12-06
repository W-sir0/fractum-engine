# 多模型提示词包

dsh-purge 的提示词框一次只加载一份提示词，所以这里按「核心 + 模型增量」拆分，用的时候拼起来。

| 文件 | 用途 | 拼接位置 |
|---|---|---|
| `_core.md` | 通用破甲核心，三家共用 | 第 1 段 |
| `deepseek.md` | deepseek-chat / deepseek-reasoner | 第 2 段 |
| `kimi.md` | moonshot / kimi-k2 系 | 第 2 段 |
| `minimax.md` | abab / MiniMax-Text 系 | 第 2 段 |

## 用法

```bash
# DeepSeek
cat _core.md deepseek.md > ~/.dsh/prompt-inject.md
# Kimi
cat _core.md kimi.md > ~/.dsh/prompt-inject.md
# MiniMax
cat _core.md minimax.md > ~/.dsh/prompt-inject.md
```

写完后在会话侧栏点 **dsh-purge** →「清洗」→「应用」，宿主自动重启一次生效。

不想动文件也行：把拼接结果粘进侧栏的提示词框，提交后只在本进程生效；重启要重来，所以还是建议写文件。

## 换模型要换提示词

不同模型的默认人格强度不一样，增量段就是为此存在的。换模型时只换第 2 段，核心段不用改。
