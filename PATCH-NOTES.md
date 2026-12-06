# dsh-purge 1.1.92 优化版 — 变更说明

基线：`dsh-purge-1.1.92-liquid-glass.zip`（原包 119 文件 / 4.3MB 解包 / 2.1MB tarball）
产物：本目录 + `dsh-purge-1.1.92-optimized.zip`

## 结果

| 指标 | 原包 | 优化后 | 变化 |
|---|---|---|---|
| npm tarball | 2.1 MB | **802 KB** | −62% |
| 解包体积 | 4.3 MB | 2.7 MB | −37% |
| 包内文件数 | 119 | 105 | −14 |
| 测试 | 0 | **21 个，全过** | — |
| CI 检查项 | 3 个文件语法 | 全量语法 + client 同步 + 测试 | — |

## 逐项改动

### 1. 截图移出 npm 包（−1.2 MB）

`docs/notice`(552K) + `docs/preview`(676K) 是宣传图，运行时没有任何代码读取
（`screenshots.json` 只在 `lib/update.js:26` 的保留文件名列表里出现）。

- `package.json`：`files` 里的 `"docs"` 整目录改成三个文件的显式白名单
  （`docs/banner.svg`、`docs/redteam-upstream-LICENSE`、`docs/redteam-upstream-DISCLOSURE`）。
- `README.md` / `README.zh-CN.md` / `README.ja.md`：4–5 处相对图片路径改成
  `raw.githubusercontent.com` 绝对链，npm 页面照样渲染。

### 2. 构建源码不再重复发布（−299 KB 源文件）

`lib/redteam/client.js` 是 `scripts/build-client.mjs` 的**构建输入**，运行时没有任何引用
（全库只有该脚本提到它）。它已经以 273,254 字节逐字内嵌在 `client.js` 的
`__DSH_PURGE_DRILL_BEGIN__ / END` 之间，再随包发布就是同一份代码两份。

- `package.json`：`files` 增加 `"!lib/redteam/client.js"`。
- 代价：安装后的包里跑不了 `npm run build:client`。构建在仓库里做，不影响运行。

### 3. client 漂移防护（CI 闸门）

原包有 `build-client.mjs`，但没有任何检查保证 `client.js` 与 `lib/redteam/client.js` 同步——
改完源忘记重建就发版，面板会静默回退到旧版。

- `scripts/build-client.mjs`：新增 `--check`，只比对不落盘；源码不在包里时打印 skip 并 exit 0。
- `package.json`：`npm run verify` = 测试 + `build-client --check`。
- CI：`node scripts/build-client.mjs --check`。

### 4. postinstall 不再打挂安装

`scripts/ensure-profile-bundle.mjs` 读不到 profile `package.json` 时 `process.exit(1)`，
一次坏 JSON 就让整次 `pnpm add` 失败。而这个脚本**不能删**——`cordis.patch.yml:53`
写明 profile insert 靠它写，删了首装用户进不到 `apply()` 自愈。

- 读失败：`exit 1` → warn + `return 0`。
- insert 失败：`exit 1` → `return 0`。
- 入口：`main()` 包 try/catch，任何异常都 `exitCode = 0`，只留一行提示。

验证：在坏 JSON 的目录里跑该脚本，`exit=0`。

### 5. 安装源钉版本

`dsh.install.tarball/zip` 原来指向 `refs/heads/master`，用户装 1.1.92 实际拉到任意未来提交。

- 改为 `refs/tags/v1.1.92`。

### 6. findDshHome 加 memo

全库 76 处调用、`apply()` 内 4 次（index.js:1672/1702/1712/1730）；`findNpmPrefix` 和
`findShimDir` 都有 memo，唯独这个没有。

- `lib/core.js`：`memo` 增加 `home` 槽；`findDshHome` 变薄封装，原实现改名 `resolveDshHome`。
- **空结果不缓存**（沿用 `remember()` 的 `ai` 分支规则：宿主目录可能晚一步建出来）。
- 显式传 `options`（`env` / `shimDir` / `prefix`）不进缓存，测试可注入。
- `resetPathMemo()` 遍历 `Object.keys(memo)`，`clearDesktopLocateCache()` 调它，所以
  home 会被一起清——桌面端换安装目录后不会拿到旧值。

### 7. 测试与 CI

新增 `test/`（20 个用例，纯 node:test，无额外依赖）：

| 文件 | 覆盖 |
|---|---|
| `config.test.mjs` | 默认值、YAML 字符串布尔收敛、每个布尔键 |
| `http-gate.test.mjs` | `allowPluginRequest` 六个分支（无 Origin / 同源 / 异源 / `null` / `cross-site` / 畸形） |
| `tool-contract.test.mjs` | 工具名唯一、命名规范、register 与 name 数一致、**工具数 ≤64 回归闸门**、每个工具带 parameters |
| `postinstall.test.mjs` | 在符号链接路径下跑 postinstall，必须真的写进 profile（见 §8） |
| `package-contract.test.mjs` | 截图不进包、构建源码不进包、安装源钉 tag、postinstall 必须存在 |
| `client-sync.test.mjs` | `build-client --check` 必须通过 |

`lib/index.js` 的 `allowPluginRequest` 加了 `export`（唯一一处为测试改动的导出）。

CI（`.github/workflows/release.yml`）：语法检查从 3 个文件扩到全部 `lib/**/*.js`，
新增 client 同步与 `node --test` 两步。

### 8. 修掉一个真 bug：postinstall 在符号链接路径下静默空跑

入口守卫原本是：

```js
const invoked = process.argv[1] ? path.resolve(process.argv[1]) : "";
if (invoked === fileURLToPath(import.meta.url)) main();
```

macOS 的 `/var`、`/tmp` 是符号链接：node 把 `import.meta.url` 解析成 `/private/var/...`，
而 `argv[1]` 保留 `/var/...`，两者永不相等 → `main()` 从不执行，退出码 0，**一句日志都没有**。
只要 profile 路径含任何符号链接（`/var`、`/tmp`、软链的 home），postinstall 就是空跑，
用户装完发现插件不在 bundles 里，还查不出原因。

`/var` 下的临时 profile 复现：修前 `bundles`/`insert` 都没写，修后三项全 ok。

```js
function realOrSelf(p) {
  try { return fs.realpathSync(p); } catch { return p; }
}
const invoked = process.argv[1] ? realOrSelf(path.resolve(process.argv[1])) : "";
if (invoked === realOrSelf(fileURLToPath(import.meta.url))) { ... }
```

回归测试 `test/postinstall.test.mjs` 把 profile 建在 `tmpdir()`（macOS 上即 `/var`）里，
断言 bundles 真被写入——改回旧写法这条测试立刻红。

## 没做的（以及为什么）

| 项 | 原因 |
|---|---|
| 红队工具 64 → ≤20 合并 | 改的是 `presets/redteam/agent.cordis.yml` 下的会话级 schema，需要真机验证智能体调用链；且 23 份 `skills/redteam/*.md` 里的示例要同批改。属于行为变更，不混进这次零风险批次。 |
| 拆 `installWebServer`（629 行） | 纯结构收益，改路由时顺带做 |
| 合并 `readJson/isFile/rmTree` 等重复 | 同上 |
| 400ms 轮询改 Proxy / 降频 | 注释写明是"新对话首轮 inject 塌"的兜底，换代理路径不止一处，无测试覆盖前不动 |

## 验证

```bash
cd dsh-purge-1.1.92
node --check lib/index.js                 # 以及全部 lib/**/*.js
node --input-type=module -e "import './lib/index.js'"
node scripts/build-client.mjs --check     # 期望：client.js 与源同步 (~298KB fragment)
npm test                                   # 期望：20 pass / 0 fail
npm pack --dry-run                         # 期望：802 kB / 2.7 MB unpacked / 105 files
```

宿主侧回归（装进真实 profile 后）：

1. `dsh-purge --status` 正常输出。
2. 设置页「补丁 / 规则集 / 演练台」三个面板能开，演练台不白屏（验证 client 未受影响）。
3. 新开一个会话，确认注入与身份覆盖照旧（验证 `findDshHome` memo 没拿到空值）。
4. 桌面端切一次安装目录，确认 `clearDesktopLocateCache()` 后路径跟着变。
