import { useState, useEffect } from "react";
import { GitBranch, RefreshCw, Search } from "lucide-react";
import { api, post } from "./api";
import UpgradePlanner from "./compatibility/UpgradePlanner";
import type { RepositoryAnalysis } from "../../../packages/shared/src/compatibility";
export default function Compatibility({ id }: { id: string }) {
  const [view, setView] = useState<any>(null);
  const [selected, setSelected] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [key, setKey] = useState(crypto.randomUUID());
  async function load() {
    const result = await api("/projects/" + id + "/analysis");
    setView(result);
    return result;
  }
  useEffect(() => {
    setView(null);
    setSelected("");

    load().catch((e) => setError(e.message));
  }, [id]);
  const running = view?.history?.find((r: any) =>
    ["queued", "running"].includes(r.state),
  );
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => load().catch((e) => setError(e.message)),
      1600,
    );
    return () => clearInterval(timer);
  }, [running?._id, id]);
  const record =
    view?.history?.find(
      (r: any) => r._id === selected && r.state === "completed",
    ) || view?.history?.find((r: any) => r.state === "completed");
  const data = record?.data as RepositoryAnalysis | undefined;
  const stale =
    record && view?.preview && record.fingerprint !== view.preview.fingerprint;
  async function action(name: string, fn: () => Promise<void>) {
    setBusy(name);
    setError("");
    try {
      await fn();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy("");
    }
  }
  return (
    <div className="page compatibility-page">
      <header className="compatibility-heading">
        <div>
          <h1>Compatibility</h1>
          <p className="lead">
            Discover services and plan upgrades from repository evidence.
          </p>
        </div>
        {data && (
          <button
            disabled={!!busy || !!running}
            onClick={() =>
              action("analysis", async () => {
                const r = await post("/projects/" + id + "/analysis", {
                  key,
                  refresh: true,
                });
                setKey(crypto.randomUUID());
                setSelected(r._id);

                await load();
              })
            }
          >
            <RefreshCw size={15} />
            Refresh analysis (AI)
          </button>
        )}
      </header>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {!view && <p role="status">Loading saved analysis...</p>}
      {view?.error && <p className="error">{view.error}</p>}
      {view?.prepareAvailable && (
        <div className="compact-example-notice">
          <h3>Use the compact example</h3>
          <p>
            Switch this project to a two-file service repository for a smaller
            analysis request. The original repository and chat history are
            retained; the next coding task starts a fresh session.
          </p>
          <button
            disabled={!!busy || !!running}
            onClick={() =>
              action("prepare", async () => {
                await post("/projects/" + id + "/analysis/prepare-example");
                setSelected("");

                await load();
              })
            }
          >
            {busy === "prepare" ? "Preparing..." : "Use two-file example"}
          </button>
        </div>
      )}
      {view && !data && !running && (
        <section className="analysis-empty">
          <Search size={30} />
          <h2>Analyze this repository</h2>
          <p>
            Codex identifies independently versioned services and their
            contracts from the source files below. The result is saved for
            upgrade planning. No releases or compatibility guarantees are
            invented.
          </p>
          <button
            className="primary"
            disabled={!!busy || !view.preview}
            onClick={() =>
              action("analysis", async () => {
                const r = await post("/projects/" + id + "/analysis", { key });
                setKey(crypto.randomUUID());
                setSelected(r._id);
                await load();
              })
            }
          >
            {busy === "analysis" ? "Starting..." : "Analyze project"}
          </button>
        </section>
      )}
      {view?.preview && (
        <details className="analysis-scope">
          <summary>Analysis scope and model</summary>
          <p>
            <strong>{view.policy.model}</strong> · low effort · one explicit
            request · 90-second timeout · no automatic retries
          </p>
          <p>
            {view.preview.files.length} files ·{" "}
            {(view.preview.bytes / 1024).toFixed(1)} KB · {view.preview.omitted}{" "}
            eligible files omitted. The selected contents are sent through your
            Codex provider. Navigation and upgrade calculations do not use AI.
          </p>
          <ul>
            {view.preview.files.map((f: string) => (
              <li key={f}>
                <code>{f}</code>
              </li>
            ))}
          </ul>
          <p>
            A timeout is not a token cap. An unavailable model produces an error
            instead of falling back to a larger model.
          </p>
        </details>
      )}
      {running && (
        <div className="analysis-progress" role="status">
          <RefreshCw className="spin" size={18} />
          <div>
            <strong>Analyzing the source snapshot</strong>
            <p>
              You can leave this page. The backend continues the request;
              returning does not start another one.
            </p>
          </div>
          <button
            onClick={() =>
              action("cancel", async () => {
                await post(
                  "/projects/" + id + "/analysis/" + running._id + "/cancel",
                );
                await load();
              })
            }
          >
            Cancel
          </button>
        </div>
      )}
      {view?.history?.[0] &&
        ["failed", "cancelled", "interrupted"].includes(
          view.history[0].state,
        ) && (
          <p className="notice">
            Analysis {view.history[0].state}: {view.history[0].error} No
            automatic retry was made.{" "}
            {data ? "Your previous completed analysis is still available." : ""}
          </p>
        )}
      {data && (
        <>
          <div className="analysis-meta">
            <span>Saved {new Date(record.createdAt).toLocaleString()}</span>
            <label>
              Saved analysis
              <select
                value={record._id}
                onChange={(e) => {
                  setSelected(e.target.value);
                }}
              >
                {view.history
                  .filter((r: any) => r.state === "completed")
                  .map((r: any) => (
                    <option key={r._id} value={r._id}>
                      {new Date(r.createdAt).toLocaleString()}
                    </option>
                  ))}
              </select>
            </label>
          </div>
          {stale && (
            <p className="notice">
              Repository files changed after this analysis. Refresh before
              planning or verifying an upgrade.
            </p>
          )}
          <p>{data.summary}</p>
          <section className="discovered-services">
            <h2>Services in this repository</h2>
            {!data.services.length ? (
              <p>
                No independently versioned services were established. Review the
                limitations below.
              </p>
            ) : (
              data.services.map((s) => (
                <article key={s.id}>
                  <span className="service-symbol">
                    <GitBranch size={19} />
                  </span>
                  <div>
                    <h3>
                      {s.name}
                      <span className="version-label">
                        Current: {s.currentVersion}
                      </span>
                    </h3>
                    <p>{s.description}</p>
                    <div className="version-list">
                      {s.versions.map((v) => (
                        <span
                          key={v}
                          className={v === s.currentVersion ? "current" : ""}
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                    <small>
                      Depends on:{" "}
                      {s.dependencies
                        .map(
                          (d) =>
                            data.services.find((x) => x.id === d)?.name || d,
                        )
                        .join(", ") ||
                        "No discovered service dependencies"}{" "}
                      · Source: {s.evidence.join(", ")}
                    </small>
                  </div>
                </article>
              ))
            )}
          </section>
          {data.services.length > 0 && (
            <UpgradePlanner
              key={record._id + ":" + (record.tests?.length || 0)}
              id={id}
              analysisId={record._id}
              data={data}
              locked={!!busy || !!running || !!stale}
            />
          )}
          <section className="compatibility-evidence">
            <h2>Compatibility evidence</h2>
            <p>
              Source analysis is inferred. Only local HTTP results are labelled
              tested. Missing relationships remain unknown.
            </p>
            <button
              disabled={!!busy || !!running || stale}
              onClick={() =>
                action("verify", async () => {
                  await post("/projects/" + id + "/analysis/verify", {
                    analysisId: record._id,
                  });

                  await load();
                })
              }
            >
              {busy === "verify"
                ? "Running HTTP checks..."
                : "Verify compact example locally (no AI)"}
            </button>
            <small className="verification-note">
              Available only for the unchanged two-file example. Other
              repositories are never launched from model-provided commands.
            </small>
            <details>
              <summary>
                Recorded relationships ({data.relations.length})
              </summary>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Service version</th>
                      <th>Dependency version</th>
                      <th>Result</th>
                      <th>Evidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.relations.map((r, i) => (
                      <tr key={i}>
                        <td>
                          {r.from} {r.fromVersion}
                        </td>
                        <td>
                          {r.to} {r.toVersion}
                        </td>
                        <td>{r.status}</td>
                        <td>
                          {r.basis === "tested" ? "Tested" : "Inferred"}:{" "}
                          {r.reason}
                          <small>{r.evidence.join(", ")}</small>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
            {record.tests?.length > 0 && (
              <details>
                <summary>HTTP execution details</summary>
                {record.tests.map((t: any) => (
                  <div key={t.checkout + t.pricing}>
                    <p>
                      {t.checkout} / {t.pricing}: {t.detail} ({t.duration} ms)
                    </p>
                    <pre>{t.logs}</pre>
                  </div>
                ))}
              </details>
            )}
          </section>
          {data.limitations.length > 0 && (
            <section>
              <h2>Limitations and missing information</h2>
              <ul>
                {data.limitations.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}
