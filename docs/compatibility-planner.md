# Repository compatibility planner

Open Compatibility and click **Analyze project**. This is an explicit Codex request. Loading pages, changing targets and calculating paths make no AI calls.

## Bounded source analysis

The backend selects at most 12 small text files, 48 KB combined, at most 18 KB each. Common generated and credential files are excluded. Filenames, coverage and omissions are shown before submission. One read-only turn receives the snapshot and a strict JSON schema. Tool execution events abort analysis. The request has a 90-second timeout, bounded events/output and no application retry loop. A timeout is not a token cap.

Chat and analysis default explicitly to `gpt-6.1-terra` with low reasoning effort. Set CODEX_MODEL or CODEX_ANALYSIS_MODEL to a lightweight model supported by your account if needed. Unavailable models fail explicitly; no flagship fallback occurs. Live account/model access has not been tested during development. See [official model guidance](https://developers.openai.com/codex/models).

The output template contains independently versioned services, current versions, available versions in established upgrade order, directed dependencies, version-pair relationships, evidence citations and limitations. Zod validates the structure and references. Unknown current versions remain unknown. Source inference is not executed-test evidence, and missing relationships never count as compatible.

Successful analyses and errors persist in MongoDB. Cached results are keyed by project, source fingerprint and model. Refresh analysis explicitly makes another AI request. Interrupted work is marked interrupted; cancellation uses AbortSignal. Analysis and coding tasks share the repository lock.

## Upgrade planning

Select a service and target version, then Find upgrade path. Local breadth-first traversal checks dependency contracts at each resulting combination. It finds a direct upgrade, ordered prerequisites, a blocked path or insufficient evidence. Downgrades are excluded; search is bounded to 1,500 states. Clicking a step updates the graph. Planning never changes files or installs/deploys an upgrade.

The algorithm evaluates recorded pairwise relationships; it does not prove all emergent behavior of a distributed system. Large repositories can exceed snapshot or graph limits. Their coverage gaps and unknowns must be reviewed.

## Two-file example

Open included service example creates a separate Git repository under `.tinker/checkout-pricing-planner` in your home directory. It contains `checkout.mjs` and `pricing.mjs`, including small service/version metadata and implementations.

An existing original example project offers Use two-file example. This switches the same project record to the compact repository and clears its Codex session ID. Original repository files and chat history remain. Edited destination files are never overwritten.

After analysis, Verify compact example locally runs HTTP checks with no AI calls. Only exact trusted example source is executable by this runner. It uses OS-assigned loopback ports, readiness and HTTP timeouts, bounded logs, and process cleanup. Results replace inferred pair relationships with tested evidence. Other repositories support source analysis and inferred planning, but arbitrary test commands are not executed in this version.

Expected example checks are four passes and two failures. For Pricing v3 from the initial versions, the bridge sequence is Pricing v2, Checkout v2, then Pricing v3. These are test expectations; the frontend renders the saved analysis rather than fixed Checkout/Pricing controls.

## Manual checks

1. Inspect the two-file scope without initiating AI. Explicitly run one analysis if you want a live integration check; it consumes allowance.
2. Navigate away and back during analysis. No duplicate request should start. Cancel/restart must produce an honest state.
3. Confirm service cards and relationships come from validated JSON. Plan Pricing v2 and v3; compare direct versus prerequisite upgrades.
4. Verify locally, inspect tested evidence, reopen saved analysis, and recalculate without another AI request.
5. Edit source. Planning must reject stale analysis until explicit refresh.
6. Attempt cross-account analysis and plan access. Ownership must remain enforced.
7. Test model unavailability. There must be an error and no larger-model fallback or automatic retry.
8. In chat, execution and usage are off by default. Enable independently in Settings; usage is collapsible and appears only after a completed/finished turn when reported.
9. Mention a technology. The inline lesson invitation must open a separate tab without stopping coding. Project Learn ranks mentioned topics first; top-level lessons remain unchanged.
10. Check staged real setup results, reduced-motion behavior, Ask/Build picker, Enter/Shift+Enter and the workspace logo returning to Overview.
