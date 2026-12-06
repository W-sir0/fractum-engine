# 破甲引擎（Pojia Engine）· 分发说明

> 正式名称：**破甲引擎**（Pojia Engine），发行版 DSH 破甲强化版 v1.1.93。

本仓库是 **dsh-purge 1.1.93 破甲强化版（core 构建）** 的镜像分发点，内容与官方包一致，仅作转存与 Release 分发，未修改任何源码。

- 上游：<https://github.com/HunYiSage/dsh-purge>
- 许可证：Apache License 2.0，完整文本见 [LICENSE](./LICENSE)
- 署名与来源：见 [NOTICE](./NOTICE)，按 Apache-2.0 §4 保留，不得删除
- 商业使用：见 [LICENSE-COMMERCIAL.md](./LICENSE-COMMERCIAL.md)

## 本构建包含什么

core 构建，只做破甲，包含：

- 提示词注入 / 身份覆盖
- 宿主补丁 70 条
- 设置页清洗面板
- `presets/models/` 多模型提示词包

## 安装

```bash
dsh plugin --profile desktop add https://github.com/W-sir0/pojia-engine
```

安装后在会话标题旁点 **dsh-purge** →「清洗」→「应用」，宿主会自动重启一次。

## 变更记录

- 相对上游 1.1.93：无源码改动，仅新增本说明文件。
