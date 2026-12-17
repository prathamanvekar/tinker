import { z } from "zod";
const id = z
  .string()
  .regex(/^[a-zA-Z0-9_.-]+$/)
  .max(60);
const version = z.string().min(1).max(60);
const evidence = z.array(z.string().min(1).max(200)).min(1).max(6);
export const analysisSchema = z
  .object({
    summary: z.string().min(1).max(1200),
    services: z
      .array(
        z
          .object({
            id,
            name: z.string().min(1).max(80),
            description: z.string().max(400),
            currentVersion: version,
            versions: z.array(version).min(1).max(8),
            dependencies: z.array(id).max(8),
            evidence,
          })
          .strict(),
      )
      .max(8),
    relations: z
      .array(
        z
          .object({
            from: id,
            fromVersion: version,
            to: id,
            toVersion: version,
            status: z.enum(["compatible", "incompatible", "unknown"]),
            reason: z.string().min(1).max(500),
            evidence,
          })
          .strict(),
      )
      .max(256),
    limitations: z.array(z.string().max(500)).max(12),
  })
  .strict();
export function validateAnalysis(value: unknown, files: string[]) {
  const result = analysisSchema.parse(value);
  const names = new Set(result.services.map((s) => s.id));
  if (names.size !== result.services.length)
    throw new Error("Analysis contains duplicate service IDs.");
  const citation = (s: string) =>
    files.some((f) => s === f || s.startsWith(f + ":"));
  for (const s of result.services) {
    if (
      new Set(s.versions).size !== s.versions.length ||
      !s.versions.includes(s.currentVersion)
    )
      throw new Error(
        "Invalid current version or duplicate versions in analysis.",
      );
    if (
      s.dependencies.some((d) => !names.has(d) || d === s.id) ||
      s.evidence.some((e) => !citation(e))
    )
      throw new Error("Analysis references an unknown service or source file.");
  }
  const pairs = new Set<string>();
  for (const r of result.relations) {
    const a = result.services.find((s) => s.id === r.from),
      b = result.services.find((s) => s.id === r.to);
    if (
      !a ||
      !b ||
      !a.dependencies.includes(b.id) ||
      !a.versions.includes(r.fromVersion) ||
      !b.versions.includes(r.toVersion) ||
      r.evidence.some((e) => !citation(e))
    )
      throw new Error("Analysis contains an invalid compatibility relation.");
    const key = JSON.stringify([r.from, r.fromVersion, r.to, r.toVersion]);
    if (pairs.has(key)) throw new Error("Duplicate compatibility relation.");
    pairs.add(key);
  }
  return result;
}
