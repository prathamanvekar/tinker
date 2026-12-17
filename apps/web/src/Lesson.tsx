import HighlightedCode from "./components/HighlightedCode";
import Interactive from "./components/LessonInteractive";
import { lessonDetails } from "./lessonDetails";
import ThemeToggle from "./components/ThemeToggle";
import { useState, useEffect, useLayoutEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { lessons } from "./lessons";
import { api, post } from "./api";
export default function Lesson() {
  const { topic, projectId } = useParams();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [topic, projectId]);
  const lesson = lessons.find((l) => l.id === topic);
  const [answer, setAnswer] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [snippet, setSnippet] = useState("");
  const [personal, setPersonal] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    setAnswer(null);
    setDone(false);
    api("/progress")
      .then((p) =>
        setDone(
          p.some((v: any) => v.topic === topic && v.status === "completed"),
        ),
      )
      .catch(() => {});
  }, [topic]);
  if (!lesson) return <p>Lesson not found.</p>;
  async function complete() {
    try {
      await api("/progress/" + topic, {
        method: "PUT",
        body: JSON.stringify({ status: "completed" }),
      });
      setDone(true);
    } catch (e: any) {
      setError(e.message);
    }
  }
  return (
    <main className="lesson-page">
      <div className="lesson-theme">
        <ThemeToggle />
      </div>
      <Link
        className="back"
        to={projectId ? "/app/projects/" + projectId + "/learn" : "/app/learn"}
      >
        <ArrowLeft size={16} /> Back to workspace
      </Link>
      <div className="lesson-heading">
        <span className="topic-icon">{lesson.name.slice(0, 2)}</span>
        <span>Introduction and practice</span>
      </div>
      <h1>{lesson.name}</h1>
      <p className="lead">{lesson.question}</p>
      <p>{lesson.text}</p>
      <section className="lesson-concepts">
        <h2>Core concepts</h2>
        <dl>
          {lessonDetails[lesson.id].terms.map(([term, definition]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{definition}</dd>
            </div>
          ))}
        </dl>
        <h2>How it works</h2>
        {lessonDetails[lesson.id].explanation.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <h3>Example</h3>
        <pre>
          <HighlightedCode
            code={lessonDetails[lesson.id].code}
            language={lesson.id}
          />
        </pre>
        <p className="notice">
          <strong>Common mistake: </strong>
          {lessonDetails[lesson.id].mistake}
        </p>
      </section>
      <h2>Interactive example</h2>
      <Interactive key={topic} topic={topic!} />
      <h2>Check your understanding</h2>
      <p>{lesson.check}</p>
      <div className="answers">
        {lesson.options.map((option, i) => (
          <button
            key={option}
            className={answer === i ? "selected" : ""}
            onClick={() => setAnswer(i)}
          >
            {option}
          </button>
        ))}
      </div>
      {answer !== null && (
        <div className="notice">
          {answer === lesson.answer ? "Correct. " : "Try again. "}
          {lesson.feedback}
        </div>
      )}
      <h2>Practical takeaway</h2>
      <p>{lesson.takeaway}</p>
      <a href={lesson.ref} target="_blank" rel="noreferrer">
        Read the official reference ↗
      </a>
      <div className="lesson-footer">
        <button
          className="primary"
          disabled={answer !== lesson.answer || done}
          onClick={complete}
        >
          <Check size={16} />
          {done ? "Lesson completed" : "Complete lesson"}
        </button>
        <span>Your progress is saved to your account.</span>
      </div>
      {projectId && (
        <details>
          <summary>Personalize an example (optional AI request)</summary>
          <p>
            Only the excerpt below and this lesson’s topic leave your machine.
            Enter a provider key in Settings first. Standard content stays
            available if the provider fails.
          </p>
          <label>
            Selected project code excerpt
            <textarea
              value={snippet}
              onChange={(e) => setSnippet(e.target.value)}
              maxLength={4000}
            />
          </label>
          <button
            disabled={busy || !snippet}
            onClick={async () => {
              setBusy(true);
              setError("");
              try {
                setPersonal(
                  await post("/projects/" + projectId + "/personalize", {
                    topic,
                    snippet,
                  }),
                );
              } catch (e: any) {
                setError(e.message);
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? "Requesting…" : "Send excerpt and personalize"}
          </button>
          {personal && (
            <div>
              <p>{personal.example}</p>
              <p>{personal.why}</p>
              <p>{personal.question}</p>
            </div>
          )}
        </details>
      )}
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
    </main>
  );
}
