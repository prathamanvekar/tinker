import { useState } from "react";
import { ArrowRight, Check, AlertCircle } from "lucide-react";
import { post } from "../api";
import ServiceGraph from "./ServiceGraph";
import type {
  RepositoryAnalysis,
  UpgradePlan,
} from "../../../../packages/shared/src/compatibility";
export default function UpgradePlanner({
  id,
  analysisId,
  data,
  locked,
}: {
  id: string;
  analysisId: string;
  data: RepositoryAnalysis;
  locked: boolean;
}) {
  const [service, setService] = useState("");
  const [target, setTarget] = useState("");
  const [plan, setPlan] = useState<UpgradePlan | null>(null);
  const [step, setStep] = useState(-1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const chosen = data.services.find((s) => s.id === service);
  async function action(_name: string, fn: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}{" "}
      <section className="upgrade-planner">
        <h2>Plan a service upgrade</h2>
        <p>
          Select a service and target version. Planning reads the saved
          compatibility graph and makes no AI request.
        </p>
        <form
          className="upgrade-controls"
          onSubmit={(e) => {
            e.preventDefault();
            action("plan", async () => {
              setPlan(
                await post("/projects/" + id + "/analysis/plan", {
                  analysisId: analysisId,
                  service,
                  target,
                }),
              );
              setStep(-1);
            });
          }}
        >
          <label>
            Service
            <select
              required
              value={service}
              onChange={(e) => {
                setService(e.target.value);
                setTarget("");
                setPlan(null);
              }}
            >
              <option value="">Choose a service</option>
              {data.services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <ArrowRight size={18} />
          <label>
            Target version
            <select
              required
              disabled={!chosen}
              value={target}
              onChange={(e) => {
                setTarget(e.target.value);
                setPlan(null);
              }}
            >
              <option value="">Choose a version</option>
              {chosen?.versions.map((v) => (
                <option key={v} value={v}>
                  {v}
                  {v === chosen.currentVersion ? " (current)" : ""}
                </option>
              ))}
            </select>
          </label>
          <button className="primary" disabled={!target || busy || locked}>
            {busy ? "Calculating..." : "Find upgrade path"}
          </button>
        </form>
        {plan && (
          <div className={"plan-result " + plan.status} role="status">
            <div className="plan-result-title">
              {["ready", "prerequisites", "current"].includes(plan.status) ? (
                <Check size={19} />
              ) : (
                <AlertCircle size={19} />
              )}
              <h3>
                {
                  {
                    ready: "Direct upgrade available",
                    prerequisites: "Upgrade sequence",
                    blocked: "No supported sequence",
                    unknown: "More evidence needed",
                    current: "Already selected",
                  }[plan.status]
                }
              </h3>
            </div>
            <p>{plan.message}</p>
            {plan.steps.length > 0 && (
              <>
                <p className="evidence-label">
                  {plan.steps.every((s) => s.evidence === "tested")
                    ? "All steps backed by executed HTTP checks."
                    : "Includes source-inferred compatibility. This is a proposed sequence, not a test guarantee."}
                </p>
                <ol className="upgrade-steps">
                  {plan.steps.map((s, i) => (
                    <li key={i}>
                      <button
                        className={step === i ? "selected" : ""}
                        onClick={() => setStep(i)}
                      >
                        <span className="step-number">{i + 1}</span>
                        <span>
                          <strong>
                            {
                              data.services.find((x) => x.id === s.service)
                                ?.name
                            }
                          </strong>
                          <span>
                            {s.from} <ArrowRight size={13} /> {s.to}
                          </span>
                        </span>
                        <small>
                          {s.evidence === "tested" ? "Tested" : "Inferred"}
                        </small>
                      </button>
                      <p>
                        {s.reasons.join(" ") ||
                          "No other service dependency was established in the analysis."}
                      </p>
                    </li>
                  ))}
                </ol>
                <button className="plain" onClick={() => setStep(-1)}>
                  Show current versions
                </button>
              </>
            )}
          </div>
        )}
        <ServiceGraph
          services={data.services}
          selected={service}
          versions={plan && step >= 0 ? plan.steps[step]?.state : undefined}
        />
      </section>
    </>
  );
}
