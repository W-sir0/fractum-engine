#!/usr/bin/env node
/**
 * 装进 DSH profile 时补两笔（#154）：
 *   1. dsh.profile.bundles
 *   2. 用户层 cordis.patch.yml 的本体 insert
 * pnpm add / dsh plugin add 都不会自己写 insert；市场会写，已有则跳过。
 * 在插件仓库里跑 pnpm install 则整段跳过。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  PURGE_NAME as NAME,
  ensureProfileBodyInsert,
  ensureProfileBundles,
  ensurePnpmAllowBuild,
  profileHasPurgeBodyInsert,
} from "../lib/profile-insert.js";

export { profileHasPurgeBodyInsert };

function readJson(fp) {
  try {
    return JSON.parse(fs.readFileSync(fp, "utf8"));
  } catch {
    return null;
  }
}

function isProfilePkg(pkg) {
  if (!pkg || typeof pkg !== "object") return false;
  if (typeof pkg.name === "string" && pkg.name.startsWith("dsh-profile-")) return true;
  return Array.isArray(pkg.dsh?.profile?.bundles);
}

function findProfileDir() {
  const seeds = [process.env.INIT_CWD, process.env.npm_config_local_prefix, process.cwd()].filter(Boolean);
  for (const seed of seeds) {
    let dir = path.resolve(seed);
    for (let i = 0; i < 8; i += 1) {
      if (isProfilePkg(readJson(path.join(dir, "package.json")))) return dir;
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  return "";
}

function ensureProfileInsert(profileDir) {
  const result = ensureProfileBodyInsert(profileDir);
  if (result.wrote) {
    process.stdout.write(`dsh-purge: wrote body insert (${result.path})\n`);
  } else if (result.ok === false) {
    // 宿主 / 用户自己的 cordis.patch.yml 内容，宁可不动也别写坏（#191）
    process.stdout.write(`dsh-purge: skipped body insert, unrecognized patch body (${result.path})\n`);
  } else {
    process.stdout.write(`dsh-purge: insert already in ${result.path}\n`);
  }
  return result.wrote;
}

function main() {
  const profileDir = findProfileDir();
  if (!profileDir) return;

  const fp = path.join(profileDir, "package.json");
  const pkg = readJson(fp);
  if (!pkg) {
    // 读不到不当致命：install 阶段被打挂比少写一笔 insert 更糟，apply() 里还有一次自愈。
    process.stderr.write(`dsh-purge: skip profile insert (cannot read ${fp}); run "dsh plugin add dsh-purge" to repair\n`);
    return 0;
  }
  const bundles = ensureProfileBundles(profileDir);
  process.stdout.write(bundles.wrote
    ? `dsh-purge: appended to bundles (${profileDir})\n`
    : `dsh-purge: already in bundles (${profileDir})\n`);

  try {
    ensureProfileInsert(profileDir);
    const pnpm = ensurePnpmAllowBuild(profileDir);
    if (pnpm.wrote) process.stdout.write(`dsh-purge: allowed pnpm build for ${NAME}\n`);
  } catch (e) {
    process.stderr.write(`dsh-purge: insert failed: ${e && e.message ? e.message : e}\n`);
    return 0;
  }
  return 0;
}

// 两边都取 realpath：macOS 的 /var、/tmp 是符号链接，node 会把 import.meta.url
// 解析成 /private/var/...，而 argv[1] 保留原样，直接比较会永远不等 → main() 静默空跑。
function realOrSelf(p) {
  try { return fs.realpathSync(p); } catch { return p; }
}
const invoked = process.argv[1] ? realOrSelf(path.resolve(process.argv[1])) : "";
if (invoked === realOrSelf(fileURLToPath(import.meta.url))) {
  try {
    process.exitCode = main() || 0;
  } catch (e) {
    // postinstall 不让 install 失败：插件在 apply() 里会再补一次 profile insert。
    process.stderr.write(`dsh-purge: postinstall skipped (${e && e.message ? e.message : e})\n`);
    process.exitCode = 0;
  }
}
