import { Codex } from "@openai/codex-sdk";
import { exec } from "./git.js";
let executable: string | undefined;
export async function codexPath() {
  if (process.env.CODEX_PATH) return process.env.CODEX_PATH;
  if (executable) return executable;
  try {
    const r = await exec(
      process.platform === "win32" ? "where.exe" : "which",
      ["codex"],
      { timeout: 5000 },
    );
    executable = r.stdout
      .trim()
      .split(/\r?\n/)
      .find((p) => process.platform !== "win32" || p.endsWith(".exe"));
  } catch {
    /* SDK bundled executable fallback */
  }
  return executable;
}
export async function client() {
  return new Codex({ codexPathOverride: await codexPath() });
}
export async function codexStatus() {
  const p = await codexPath();
  if (!p)
    return {
      state: "missing",
      detail: "Install: npm install -g @openai/codex. Then run codex login.",
    };
  try {
    const v = await exec(p, ["--version"], { timeout: 5000 });
    let login = "";
    try {
      const r = await exec(p, ["login", "status"], { timeout: 5000 });
      login = (r.stdout + r.stderr).trim();
    } catch {
      return {
        state: "needs-attention",
        detail: v.stdout.trim() + " — run codex login",
      };
    }
    return { state: "ready", detail: v.stdout.trim() + " · " + login };
  } catch (e: any) {
    return { state: "needs-attention", detail: e.message };
  }
}
