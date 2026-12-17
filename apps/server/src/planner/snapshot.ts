import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { git, repository } from "../git.js";
export async function snapshot(directory: string) {
  const root = await repository(directory);
  const tracked = (
    await git(root, ["ls-files", "--cached", "--others", "--exclude-standard"])
  )
    .split(/\r?\n/)
    .filter(Boolean);
  const eligible = [...new Set(tracked)]
    .filter(
      (f) =>
        !/(^|\/)(node_modules|dist|build|vendor|coverage|\.git)(\/|$)|(^|\/)(\.env[^/]*|[^/]*(?:secret|credential|private-key)[^/]*)|(?:lock|\.min)\./i.test(
          f,
        ) &&
        /\.(?:[cm]?[jt]sx?|py|json|md|ya?ml|toml|go|rs|java|kt|cs|php|rb|c|cpp|h|hpp|swift|proto|graphql|sql)$/i.test(
          f,
        ),
    )
    .sort((a, b) => {
      const score = (f: string) =>
        /package\.json$|compose\.ya?ml$|README\.md$|compatib/i.test(
          f,
        )
          ? 0
          : 1;
      return score(a) - score(b) || a.localeCompare(b);
    });
  if (eligible.length > 2000)
    throw new Error(
      "Repository is too large for bounded analysis. Use a smaller service-focused repository.",
    );
  const hash = createHash("sha256");
  const files: { path: string; content: string }[] = [];
  let bytes = 0;
  for (const name of eligible) {
    const absolute = await fs.realpath(path.join(root, name));
    const relative = path.relative(root, absolute);
    if (relative.startsWith("..") || path.isAbsolute(relative)) continue;
    const stat = await fs.stat(absolute);
    if (!stat.isFile()) continue;
    if (files.length >= 12 || stat.size > 18000 || bytes + stat.size > 48000) {
      hash.update(name + ":" + stat.size + ":" + stat.mtimeMs);
      continue;
    }
    const content = await fs.readFile(absolute, "utf8");
    if (
      content.includes("\0") ||
      /(?:BEGIN .*PRIVATE KEY|sk-[A-Za-z0-9_-]{20,})/.test(content)
    )
      continue;
    hash.update(name + "\0" + content);
    files.push({ path: name, content });
    bytes += Buffer.byteLength(content);
  }
  if (!files.length)
    throw new Error(
      "No readable source files found. Analysis includes at most 12 small source/configuration files.",
    );
  return {
    directory: root,
    fingerprint: hash.digest("hex"),
    files,
    bytes,
    eligible: eligible.length,
    omitted: eligible.length - files.length,
  };
}
