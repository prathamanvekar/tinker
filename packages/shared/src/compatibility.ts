export type Service = {
  id: string;
  name: string;
  description: string;
  currentVersion: string;
  versions: string[];
  dependencies: string[];
  evidence: string[];
};
export type Relation = {
  from: string;
  fromVersion: string;
  to: string;
  toVersion: string;
  status: "compatible" | "incompatible" | "unknown";
  reason: string;
  evidence: string[];
  basis?: "inferred" | "tested";
};
export type RepositoryAnalysis = {
  summary: string;
  services: Service[];
  relations: Relation[];
  limitations: string[];
};
export type UpgradeStep = {
  service: string;
  from: string;
  to: string;
  state: Record<string, string>;
  evidence: "inferred" | "tested";
  reasons: string[];
};
export type UpgradePlan = {
  status: "ready" | "prerequisites" | "blocked" | "unknown" | "current";
  steps: UpgradeStep[];
  message: string;
  explored: number;
};
export function planUpgrade(
  data: RepositoryAnalysis,
  serviceId: string,
  target: string,
): UpgradePlan {
  const service = data.services.find((s) => s.id === serviceId);
  const empty = (
    status: UpgradePlan["status"],
    message: string,
    explored = 0,
  ): UpgradePlan => ({ status, steps: [], message, explored });
  if (!service || !service.versions.includes(target))
    return empty("unknown", "Select a discovered service and version.");
  if (data.services.some((s) => s.currentVersion === "unknown"))
    return empty(
      "unknown",
      "Current service versions are not fully established. Confirm them in repository metadata and refresh analysis before planning.",
    );
  if (service.currentVersion === target)
    return empty("current", "This service is already at the selected version.");
  const targetIndex = service.versions.indexOf(target);
  if (targetIndex < service.versions.indexOf(service.currentVersion))
    return empty("blocked", "Choose an upgrade version, not a downgrade.");
  const ids = data.services.map((s) => s.id);
  const initial = Object.fromEntries(
    data.services.map((s) => [s.id, s.currentVersion]),
  );
  const key = (state: Record<string, string>) =>
    JSON.stringify(ids.map((id) => state[id]));
  let sawUnknown = false;
  function assess(state: Record<string, string>) {
    const reasons: string[] = [];
    let tested = true;
    let pairs = 0;
    for (const s of data.services)
      for (const dependency of s.dependencies) {
        pairs++;
        const r = data.relations.find(
          (r) =>
            r.from === s.id &&
            r.fromVersion === state[s.id] &&
            r.to === dependency &&
            r.toVersion === state[dependency],
        );
        if (!r || r.status === "unknown") {
          sawUnknown = true;
          return null;
        }
        if (r.status === "incompatible") return null;
        if (r.basis !== "tested") tested = false;
        reasons.push(r.reason);
      }
    return {
      reasons,
      evidence:
        tested && pairs > 0 ? ("tested" as const) : ("inferred" as const),
    };
  }
  const queue: { state: Record<string, string>; steps: UpgradeStep[] }[] = [
    { state: initial, steps: [] },
  ];
  const seen = new Set([key(initial)]);
  let explored = 0;
  let limited = false;
  while (queue.length && explored < 1500) {
    const node = queue.shift()!;
    explored++;
    if (node.state[serviceId] === target)
      return {
        status: node.steps.length === 1 ? "ready" : "prerequisites",
        steps: node.steps,
        message:
          node.steps.length === 1
            ? "The target is compatible with the other services at their current versions."
            : "Apply these upgrades in order. Each resulting combination has recorded compatibility evidence.",
        explored,
      };
    for (const s of data.services) {
      const start = s.versions.indexOf(node.state[s.id]);
      const max = s.id === serviceId ? targetIndex : s.versions.length - 1;
      for (let i = start + 1; i <= max; i++) {
        const state = { ...node.state, [s.id]: s.versions[i] };
        const k = key(state);
        if (seen.has(k)) continue;
        const evidence = assess(state);
        if (!evidence) continue;
        if (seen.size >= 1500) {
          limited = true;
          continue;
        }
        seen.add(k);
        queue.push({
          state,
          steps: [
            ...node.steps,
            {
              service: s.id,
              from: node.state[s.id],
              to: s.versions[i],
              state,
              ...evidence,
            },
          ],
        });
      }
    }
  }
  return empty(
    sawUnknown || queue.length || limited ? "unknown" : "blocked",
    queue.length || limited
      ? "Search limit reached. Narrow the requested upgrade or reduce the version catalogue."
      : sawUnknown
        ? "Not enough compatibility evidence to establish a safe sequence. Unknown combinations do not count as compatible."
        : "No supported upgrade sequence was found among the discovered versions.",
    explored,
  );
}
