# core 版说明（只保留破甲，不含红队演练台）

这个包**只做破甲**：提示词注入、身份覆盖、70 条宿主补丁、anchor 段、能力协议、hooks 放行、子智能体控制。
红队演练台整体移除。

## 和完整版的差别

| 组件 | 完整版 | core 版 |
|---|---|---|
| 提示词注入 / 身份覆盖 | ✅ | ✅ |
| 宿主补丁（70 条） | ✅ | ✅ |
| 设置页清洗面板 | ✅ | ✅ |
| 红队预设（64 个工具） | ✅ | ❌ 不加载 |
| SQLite 事实库 / 资产库 | ✅ | ❌ 不加载 |
| `/redteam/api` 面板 | ✅ | ❌ 不加载 |
| 23 份红队技能 | ✅ | ❌ 不随包 |

## 动了什么

1. `cordis.patch.yml`：删掉 `- insert:` 里的三行（`dsh-purge/redteam`、`/store`、`/ui`），
   宿主因此不会加载演练台。这是唯一的功能开关。
2. `lib/redteam/`：只留 `role-section.js`、`platform-config.js`、`atomic-write.js`（核心 `lib/index.js` 还在用），
   其余 19 个文件删除。
3. `presets/redteam`、`skills/redteam` 删除。
4. `package.json`：`exports` 去掉 4 个 `./redteam*`，`files` 去掉 presets/skills。

## 体积

| | 完整版 | core 版 |
|---|---|---|
| npm tarball | 802 KB | **485 KB** |
| 解包 | 2.7 MB | 1.8 MB |
| 文件数 | 105 | 64 |

## 验证

```bash
node --check lib/index.js
node --input-type=module -e "import './lib/index.js'"
node --test            # 16 个用例（tool-contract 随红队工具一起移除）
```

## 想装回演练台

换回完整版目录即可，profile 里不需要改任何东西（bundles 里仍然是 `dsh-purge`）。
