import ModePicker from "./components/ModePicker";
import LearningInvitation from "./components/LearningInvitation";
import { useDisplayPreferences } from "./displayPreferences";
import { useState, useEffect, useLayoutEffect, useRef } from "react";

import { Terminal, Activity, Send, Square, ArrowUpRight } from "lucide-react";
import MessageContent from "./components/MessageContent";
import { api, post } from "./api";

export default function Chat({
  id,
  data,
  refresh,
}: {
  id: string;
  data: any;
  refresh: () => void;
}) {
  const preferences = useDisplayPreferences();
  const chatLayout = useRef<HTMLDivElement>(null);
  const scrollPane = useRef<HTMLDivElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const followLatest = useRef(true);
  const userScrollUntil = useRef(0);
  useLayoutEffect(() => {
    const pane = scrollPane.current;
    const layout = chatLayout.current;
    if (!pane || !layout || !transcript.current) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    const bottom = () => {
      if (followLatest.current) pane.scrollTop = pane.scrollHeight;
    };
    const resize = () => {
      const top = layout.getBoundingClientRect().top + window.scrollY;
      layout.style.height = Math.max(250, window.innerHeight - top) + "px";
      bottom();
    };
    followLatest.current = true;
    resize();
    bottom();
    const observer = new ResizeObserver(bottom);
    observer.observe(transcript.current);
    observer.observe(pane);
    const frame = requestAnimationFrame(bottom);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [id]);
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("ask");
  const [tasks, setTasks] = useState<any[]>(data.tasks);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [stream, setStream] = useState("Connecting");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [key, setKey] = useState(crypto.randomUUID());
  useEffect(() => {
    setTasks(data.tasks);
  }, [data]);
  useEffect(() => {
    const events = new EventSource("/api/projects/" + id + "/events");
    let latest = "";
    events.onmessage = (e) => {
      setStream("Connected");
      const t = JSON.parse(e.data);
      setTasks(t);
      const version = JSON.stringify(t.map((x: any) => [x._id, x.state]));
      if (version !== latest) {
        latest = version;
        refresh();
        api("/projects/" + id + "/suggestions")
          .then(setSuggestions)
          .catch(() => {});
      }
    };
    events.onerror = () => setStream("Reconnecting to progress…");
    return () => events.close();
  }, [id]);
  const task = tasks[0];
  const active = tasks.some((t) => ["queued", "running"].includes(t.state));
  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (busy || active || !prompt.trim()) return;
    setBusy(true);
    setError("");
    try {
      await post("/projects/" + id + "/tasks", { prompt, mode, key });
      setPrompt("");
      setKey(crypto.randomUUID());
      refresh();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="chat-layout" ref={chatLayout}>
      <div className="chat-main">
        <div
          className="chat-messages"
          ref={scrollPane}
          onWheel={() => {
            userScrollUntil.current = performance.now() + 700;
          }}
          onTouchMove={() => {
            userScrollUntil.current = performance.now() + 700;
          }}
          onPointerDown={() => {
            userScrollUntil.current = performance.now() + 700;
          }}
          onKeyDown={(e) => {
            if (
              [
                "ArrowUp",
                "ArrowDown",
                "PageUp",
                "PageDown",
                "Home",
                "End",
              ].includes(e.key)
            )
              userScrollUntil.current = performance.now() + 700;
          }}
          onScroll={(e) => {
            const pane = e.currentTarget;
            const atBottom =
              pane.scrollHeight - pane.scrollTop - pane.clientHeight < 70;
            if (atBottom) followLatest.current = true;
            else if (performance.now() < userScrollUntil.current)
              followLatest.current = false;
          }}
        >
          <div className="chat-transcript" ref={transcript}>
            {!data.messages.length && (
              <div className="chat-empty">
                <span className="large-mark">
                  <Terminal size={30} />
                </span>
                <h1>Project chat</h1>
                <p>
                  Ask about your code, or switch to Build to make changes.
                  <br />
                  Codex works inside your connected repository.
                </p>
                <div className="prompt-examples">
                  <button
                    onClick={() =>
                      setPrompt(
                        "Explain the structure of this repository. Do not change any files.",
                      )
                    }
                  >
                    Help me understand this repository{" "}
                    <ArrowUpRight size={16} />
                  </button>
                  <button
                    onClick={() =>
                      setPrompt(
                        "Suggest a small, useful improvement. Do not change files yet.",
                      )
                    }
                  >
                    Suggest an improvement <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            )}
            {data.messages.map((m: any) => (
              <article key={m._id} className={"message " + m.role}>
                <strong>{m.role === "user" ? "You" : "Codex"}</strong>
                <MessageContent text={m.text} role={m.role} />
              </article>
            ))}
            {suggestions.slice(0, 1).map((s) => (
              <LearningInvitation
                key={s.topic}
                id={id}
                suggestion={s}
                onDismiss={() =>
                  setSuggestions((current) =>
                    current.filter((x) => x.topic !== s.topic),
                  )
                }
              />
            ))}
            {task && (
              <section
                className={
                  "task-summary " +
                  (!active &&
                  !task.error &&
                  !preferences.execution &&
                  !preferences.usage
                    ? "quiet-task"
                    : "")
                }
              >
                <div className="task-status">
                  <Activity size={16} />
                  <strong>{task.state}</strong>
                  <span>{stream}</span>
                </div>
                {task.error && <p className="error">{task.error}</p>}
                {preferences.execution && task.events?.length > 0 && (
                  <details open={active}>
                    <summary>Execution activity ({task.events.length})</summary>
                    <pre>
                      {task.events
                        .map(
                          (ev: any) =>
                            ev.command ||
                            ev.type +
                              (ev.changes
                                ? " · " +
                                  ev.changes.map((c: any) => c.path).join(", ")
                                : ""),
                        )
                        .join("\n")}
                    </pre>
                  </details>
                )}
                {preferences.execution && task.files && (
                  <details>
                    <summary>Repository changes</summary>
                    <pre>{task.files}</pre>
                    <p className="muted">
                      Includes pre-existing working tree changes. Untracked
                      contents are not part of Git diff.
                    </p>
                  </details>
                )}
                {preferences.execution && task.diff && (
                  <details>
                    <summary>View actual Git diff</summary>
                    <pre>{task.diff}</pre>
                  </details>
                )}
                {preferences.usage && !active && task.usage && (
                  <details className="usage-summary">
                    <summary>Token usage</summary>
                    <dl>
                      {Object.entries(task.usage).map(([name, value]) => (
                        <div key={name}>
                          <dt>{name.replace(/_/g, " ")}</dt>
                          <dd>
                            {typeof value === "number"
                              ? value.toLocaleString()
                              : String(value)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                )}
                {["failed", "cancelled", "interrupted"].includes(
                  task.state,
                ) && (
                  <button
                    onClick={() => {
                      setPrompt(task.prompt);
                      setKey(crypto.randomUUID());
                    }}
                  >
                    Prepare explicit retry
                  </button>
                )}
              </section>
            )}
          </div>
        </div>
        <form className="composer" onSubmit={send}>
          <label className="sr-only" htmlFor="prompt">
            Coding prompt
          </label>
          <textarea
            id="prompt"
            rows={2}
            onInput={(e) => {
              e.currentTarget.style.height = "auto";
              e.currentTarget.style.height =
                Math.min(220, e.currentTarget.scrollHeight) + "px";
            }}
            value={prompt}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing)
                return;
              e.preventDefault();
              if (!e.repeat && !busy && !active && prompt.trim()) {
                e.currentTarget.form?.requestSubmit();
              }
            }}
            onChange={(e) => {
              setPrompt(e.target.value);
              setKey(crypto.randomUUID());
            }}
            placeholder="Ask about your code or describe a change..."
            required
            maxLength={12000}
          />
          <div>
            <ModePicker
              value={mode}
              onChange={(value) => {
                setMode(value);
                setKey(crypto.randomUUID());
              }}
            />

            <span>Enter to send · Shift+Enter for a new line</span>
            {active ? (
              <button
                type="button"
                onClick={() =>
                  post(
                    "/projects/" + id + "/tasks/" + task._id + "/cancel",
                  ).catch((e) => setError(e.message))
                }
              >
                <Square size={14} /> Cancel
              </button>
            ) : (
              <button
                className="primary"
                disabled={busy || !prompt.trim()}
                aria-label="Send coding prompt"
              >
                <Send size={16} />
                {busy ? "Starting…" : "Send"}
              </button>
            )}
          </div>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
