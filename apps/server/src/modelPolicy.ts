export function modelPolicy(kind: "chat" | "analysis" = "chat") {
  const model =
    (kind === "analysis"
      ? process.env.CODEX_ANALYSIS_MODEL
      : process.env.CODEX_MODEL) ||
    process.env.CODEX_MODEL ||
    "gpt-6.1-terra";
  return { model, modelReasoningEffort: "low" as const };
}
