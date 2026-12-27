import { execFileSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

/** Hands over a checkout of one tag or commit, and removes it afterwards. */
export async function withClone(
  repository: string,
  revision: string,
  use: (folder: string) => Promise<void>,
) {
  const folder = await mkdtemp(join(tmpdir(), "nuxt-ui-sync-"));
  const git = (...options: string[]) => execFileSync("git", ["-C", folder, ...options]);
  try {
    git("init", "--quiet");
    git("fetch", "--quiet", "--depth=1", `https://github.com/${repository}.git`, revision);
    git("-c", "advice.detachedHead=false", "checkout", "--quiet", "FETCH_HEAD");
    await use(folder);
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}
