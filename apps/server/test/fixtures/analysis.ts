import type { RepositoryAnalysis } from "../../../../packages/shared/src/compatibility.js";
export function fixture(): RepositoryAnalysis {
  return {
    summary: "Two independently versioned HTTP services.",
    services: [
      {
        id: "checkout",
        name: "Checkout",
        description: "Consumes pricing",
        currentVersion: "v1",
        versions: ["v1", "v2"],
        dependencies: ["pricing"],
        evidence: ["checkout.mjs"],
      },
      {
        id: "pricing",
        name: "Pricing",
        description: "Provides prices",
        currentVersion: "v1",
        versions: ["v1", "v2", "v3"],
        dependencies: [],
        evidence: ["pricing.mjs"],
      },
    ],
    relations: ["v1", "v2"].flatMap((c) =>
      ["v1", "v2", "v3"].map((p) => ({
        from: "checkout",
        fromVersion: c,
        to: "pricing",
        toVersion: p,
        status:
          (c === "v1" && p !== "v3") || (c === "v2" && p !== "v1")
            ? ("compatible" as const)
            : ("incompatible" as const),
        reason: "The source contract " + c + " / " + p,
        evidence: ["checkout.mjs", "pricing.mjs"],
      })),
    ),
    limitations: ["Source-derived compatibility is not an executed test."],
  };
}
