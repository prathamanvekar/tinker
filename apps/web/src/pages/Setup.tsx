import { useState, useEffect } from "react";
import { Check, Terminal } from "lucide-react";
import { api } from "../api";
export default function Setup() {
  const [visible, setVisible] = useState(0);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function load() {
    setBusy(true);
    setVisible(0);
    try {
      setData(await api("/status"));
      setError("");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void load();
  }, []);
  useEffect(() => {
    if (!data || busy) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(Object.keys(data).length);
      return;
    }
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setVisible(i);
      if (i >= Object.keys(data).length) clearInterval(timer);
    }, 150);
    return () => clearInterval(timer);
  }, [data, busy]);
  return (
    <div className="page">
      <h1>Local setup</h1>
      <p className="lead">Checks run locally without sending an AI request.</p>
      <button
        disabled={busy || (data && visible < Object.keys(data).length)}
        onClick={load}
      >
        {busy ? "Checking…" : "Recheck setup"}
      </button>
      {error && <p className="error">{error}</p>}
      <div className="status-list">
        {data &&
          Object.entries(data).map(([key, value]: any, index) => (
            <div
              key={key}
              className={
                index < visible
                  ? "setup-result revealed"
                  : "setup-result pending"
              }
            >
              <span
                className={
                  "state " + (index < visible ? value.state : "checking")
                }
              >
                {index < visible && value.state === "ready" ? (
                  <Check size={18} />
                ) : (
                  <Terminal size={18} />
                )}
              </span>
              <div>
                <h3>
                  {key === "codex"
                    ? "Codex CLI"
                    : key === "mongodb"
                      ? "MongoDB"
                      : key === "git"
                        ? "Git"
                        : "Node.js"}
                </h3>
                <p>
                  {index < visible
                    ? value.detail
                    : "Waiting to display check result..."}
                </p>
              </div>
              <span className="muted">
                {index < visible ? value.state : "Checking"}
              </span>
            </div>
          ))}
      </div>
      <h2>Codex installation & login</h2>
      <p>
        Your existing CLI login is used by the official SDK. Your model runs
        through its provider and may consume your plan allowance.
      </p>
      {["npm install -g @openai/codex", "codex login"].map((c) => (
        <div className="copy-line" key={c}>
          <code>{c}</code>
          <button onClick={() => navigator.clipboard.writeText(c)}>Copy</button>
        </div>
      ))}
      <a
        href="https://developers.openai.com/codex/cli"
        target="_blank"
        rel="noreferrer"
      >
        Official Codex setup ↗
      </a>
      <p>
        Repository access is checked when connecting and opening each project.
      </p>
    </div>
  );
}
