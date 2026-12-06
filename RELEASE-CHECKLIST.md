# 开源发布前检查清单

这份代码可以直接 `git init` 推上去，但下面 5 处**必须**改成你自己的命名空间，否则会指向
上游仓库或直接失效。

## 1. 仓库地址（package.json）

```json
"repository": { "type": "git", "url": "git+https://github.com/OWNER/dsh-purge.git" },
"homepage": "https://github.com/OWNER/dsh-purge#readme",
"bugs": { "url": "https://github.com/OWNER/dsh-purge/issues" }
```

## 2. 安装源（package.json → dsh.install）

三处 `HunYiSage/dsh-purge` 换成 `OWNER/dsh-purge`，tag 与 `version` 保持一致：

```bash
sed -i '' 's#HunYiSage/dsh-purge#OWNER/dsh-purge#g' package.json
```

## 3. CI 仓库守卫（.github/workflows/release.yml:17）

```yaml
if: github.repository == 'HunYiSage/dsh-purge'
```

不改这行，你的 fork 里 Release job 会被直接跳过（静默不跑，看起来像 CI 没触发）。
改成 `OWNER/dsh-purge`，或整行删掉。

## 4. README 图片（13 处 raw 绝对链）

```bash
sed -i '' 's#HunYiSage/dsh-purge#OWNER/dsh-purge#g' README.md README.zh-CN.md README.ja.md
```

想改回仓库内相对路径（GitHub 能渲染、npm 页面会裂）也可以：

```bash
sed -i '' 's#https://raw.githubusercontent.com/OWNER/dsh-purge/master/##g' README*.md
```

## 5. 署名与许可（不要删）

| 文件 | 作用 |
|---|---|
| `LICENSE` | Apache-2.0 主许可 |
| `NOTICE` | Apache-2.0 要求保留的归属声明 |
| `LICENSE-COMMERCIAL.md` | 商业授权条款 |
| `docs/redteam-upstream-LICENSE` / `-DISCLOSURE` | 上游红队组件来源与披露 |

`package.json` 的 `description` 里也写了「如要二开，请查看署名要求部分」，README 里有对应章节。
改仓库地址时把这些一起保留，否则等于抹掉上游归属。

## 发版流程

```bash
npm test                       # 21 个用例，必须全绿
node scripts/build-client.mjs --check
npm pack --dry-run             # 期望 ~800 KB / 105 files
git tag v1.1.93 && git push --tags
```

push 到 master 后 `release.yml` 会自动：跑语法检查 → 跑测试 → 建 GitHub Release → 附上 zip。

## 已知的宿主版本差异

`dshTarget` 声明为 `0.2.1-rc.5` / `0.2.1-rc.2`。宿主如果升到 0.2.2-rc.5，
`/dsh-purge/status` 会报 `host_supported: false` 并出现 `patches_drifted`——
补丁锚点对不上，需要重新对齐后再应用。这不是打包问题，是宿主 API 变更。
