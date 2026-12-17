import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import path from "node:path";
export const exec = promisify(execFile);
export async function git(directory: string, args: string[]) {
  return (
    await exec("git", ["-C", directory, ...args], {
      timeout: 30000,
      maxBuffer: 1024 * 1024,
    })
  ).stdout.trim();
}
export function github(url: string) {
  if (
    !/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:\.git)?$/.test(
      url,
    )
  )
    throw new Error("Use an HTTPS GitHub repository URL without credentials.");
  return url.replace(/\.git$/, "").toLowerCase();
}
export async function repository(directory: string, url?: string) {
  if (!path.isAbsolute(directory))
    throw new Error("Choose an absolute repository directory.");
  const canonical = await fs.realpath(directory);
  const root = await git(canonical, ["rev-parse", "--show-toplevel"]);
  if ((await fs.realpath(root)).toLowerCase() !== canonical.toLowerCase())
    throw new Error("Select the repository root directory.");
  if (url) {
    const remote = await git(canonical, ["remote", "get-url", "origin"]);
    const normalized = remote.replace(
      /^git@github.com:/,
      "https://github.com/",
    );
    if (github(normalized) !== github(url))
      throw new Error("The repository origin does not match the GitHub URL.");
  }
  return process.platform === "win32" ? canonical.toLowerCase() : canonical;
}
export async function clone(url: string, directory: string) {
  github(url);
  if (!path.isAbsolute(directory))
    throw new Error("Choose an absolute destination.");
  try {
    if ((await fs.readdir(directory)).length)
      throw new Error("Destination is not empty. Choose an empty directory.");
  } catch (e: any) {
    if (e.code !== "ENOENT") throw e;
  }
  await fs.mkdir(directory, { recursive: true });
  const target = await fs.realpath(directory);
  await exec("git", ["clone", "--", url, target], {
    timeout: 120000,
    maxBuffer: 1024 * 1024,
  });
  return repository(target, url);
}
