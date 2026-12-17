import {
  useDisplayPreferences,
  setDisplayPreference,
} from "../displayPreferences";
import { useState, useEffect } from "react";
import { api } from "../api";
import ThemeToggle from "../components/ThemeToggle";
export default function Preferences() {
  const display = useDisplayPreferences();
  const [suggestions, setSuggestions] = useState(true);
  const [provider, setProvider] = useState("openai");
  const [key, setKey] = useState("");
  const [model, setModel] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    api("/me")
      .then((u) => setSuggestions(u.suggestions))
      .catch(() => {});
  }, []);
  return (
    <div className="page narrow">
      <h1>Settings</h1>
      <section className="theme-preferences">
        <div>
          <h2>Appearance</h2>
          <p>Choose a light or dark theme for this browser.</p>
        </div>
        <ThemeToggle />
      </section>
      <section className="settings-section">
        <h2>Chat display</h2>
        <p className="muted">
          Show optional diagnostics in this browser. Your messages remain
          visible regardless of these settings.
        </p>
        {(["execution", "usage"] as const).map((name) => (
          <label className="settings-switch" key={name}>
            <span>
              <strong>
                {name === "execution" ? "Execution activity" : "Token usage"}
              </strong>
              <small>
                {name === "execution"
                  ? "Show commands, changed files and Git diff."
                  : "Show a collapsible usage summary after a task finishes, when reported."}
              </small>
            </span>
            <input
              type="checkbox"
              role="switch"
              checked={display[name]}
              onChange={(e) => setDisplayPreference(name, e.target.checked)}
            />
          </label>
        ))}
      </section>
      <h2>Learning suggestions</h2>
      <label className="checkbox">
        <input
          type="checkbox"
          checked={suggestions}
          onChange={async (e) => {
            const checked = e.target.checked;
            try {
              await api("/me", {
                method: "PATCH",
                body: JSON.stringify({ suggestions: checked }),
              });
              setSuggestions(checked);
            } catch (e: any) {
              setMessage(e.message);
            }
          }}
        />{" "}
        Offer lessons when a technology comes up
      </label>
      <h2>Optional lesson personalization</h2>
      <p>
        Keys stay in backend memory for your current Tinker session. Restarting
        the backend or logging out clears them. They do not replace Codex
        authentication.
      </p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await api("/credentials", {
              method: "PUT",
              body: JSON.stringify({ provider, key, model }),
            });
            setKey("");
            setMessage(
              "Provider saved for this session. Open a project lesson to select an excerpt.",
            );
          } catch (e: any) {
            setMessage(e.message);
          }
        }}
      >
        <label>
          Provider
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
          >
            <option value="openai">OpenAI</option>
            <option value="gemini">Gemini</option>
          </select>
        </label>
        <label>
          Model identifier
          <input
            required
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="Enter an available model from your provider"
          />
        </label>
        <label>
          API key
          <input
            required
            type="password"
            autoComplete="off"
            value={key}
            onChange={(e) => setKey(e.target.value)}
          />
        </label>
        <button className="primary">Save for this session</button>
      </form>
      {message && (
        <p role="status" className="notice">
          {message}
        </p>
      )}
      <h2>Coding model</h2>
      <p>
        Set CODEX_MODEL in the server environment to select a model available to
        your account. The default is the lightweight gpt-6.1-terra model.
        Unavailable models fail explicitly; no larger model is selected
        automatically. Tasks request low reasoning effort and stop after ten
        minutes; this is not a hard token limit.
      </p>
    </div>
  );
}
