# Changelog

## 1.1.93 — 打包与安装修复（本仓库首个自维护版本）

相对上游 1.1.92，只动打包、安装与启动路径，不改任何清洗/注入行为。

### 体积

| 指标 | 1.1.92 | 1.1.93 |
|---|---|---|
| npm tarball | 2,079,114 B | 802,125 B（−61%） |
| 包内文件 | 119 | 105 |
| 解包 | 4.3 MB | 2.7 MB |

### 修复

- **postinstall 在符号链接路径下静默空跑**（macOS `/var`、`/tmp`）：入口守卫比较
  `argv[1]` 与 `fileURLToPath(import.meta.url)`，前者保留 `/var/...`、后者被解析成
  `/private/var/...`，永不相等 → `main()` 不执行、退出码 0、无日志。现两边都取 realpath。
- **install 被打挂**：读不到 profile `package.json` 时原本 `exit 1`，现降级为警告并返回 0。
- **client 漂移**：`build-client.mjs` 新增 `--check`，CI 拦截「改了源忘记重建」。

### 变更

- 截图（`docs/notice`、`docs/preview`，1.2 MB）移出 npm 包，README 改用 raw 绝对链。
- 构建输入 `lib/redteam/client.js` 移出 npm 包（已逐字内嵌进 `client.js`，273 KB）。
- `dsh.install.tarball/zip` 由 `refs/heads/master` 改为钉死 tag。
- `findDshHome()` 增加 memо（空结果不缓存；显式传参不缓存；`resetPathMemo()` 会清）。

### 测试与 CI

- 新增 21 个 `node:test` 用例（配置收敛、HTTP 同源闸门、工具契约、包契约、client 同步、postinstall 符号链接回归）。
- CI：全量 `node --check` + client 同步 + 测试，先跑测试再发版。

详细逐项改动与验证命令见 `PATCH-NOTES.md`。
