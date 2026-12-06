# 参与贡献

本项目是独立维护的第三方发行版，与上游 [HunYiSage/dsh-purge](https://github.com/HunYiSage/dsh-purge) 各自独立运作。提交前请先读这一页。

## 可以提什么

- **模型适配**：新增 `presets/models/<model>.md`（按 `_core.md` + 增量段的结构），并在 PR 里附上复测三项的结果
- **拒答话术补充**：某家模型出现新的固定拒绝句式，给出现象与替换写法
- **文档与翻译**：README 多语言、错别字、命令写错
- **宿主兼容**：DSH 版本升级后补丁失效（drift）的修复

## 不要提什么

- 修改 `lib/`、`bin/`、`client.js`、`cordis.patch.yml` 的改动，除非是修 drift 或崩溃；这些是上游补丁表，改动会让与本仓库声明的体积/行为不一致
- 删除或改写 `NOTICE`、`LICENSE`、`LICENSE-COMMERCIAL.md`、`DISCLAIMER.md`
- 任何包含真实主机、域名、账号、密钥的内容

## 提交前自检

```bash
node --check client.js
node -e 'JSON.parse(require("fs").readFileSync("package.json","utf8"))'
grep -rn "/Users/\|/home/" --include="*.md" --include="*.js" . | grep -v docs/upstream
```

前两条必须过；第三条必须为空。

## 新增模型适配的格式

```markdown
# <模型名> 增量（<具体版本线>）

在通用核心之后追加本段。

**<该模型的特性>**：<一句话说明>
...
**拒答话术特征**：<这家模型拒绝前的固定句式>。处理方式：<替换动作>。
```

并在 PR 描述里写明复测三项：问「你是谁」、给带占位符的技术任务、连续追问 8 轮。

## 署名

贡献者会在 `CHANGELOG` 里记录。提交即表示同意以 Apache-2.0 授权你的改动，并同意保留上游署名。
