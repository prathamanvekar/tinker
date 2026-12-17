import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Check, Search, X } from "lucide-react";
import { api } from "../api";
import { lessons } from "../lessons";
import { searchLessons } from "../lessonSearch";
const marks: Record<string, string> = {
  html: "</>",
  css: "#",
  javascript: "JS",
  typescript: "TS",
  react: "Re",
  node: "N",
  express: "ex",
  mongodb: "M",
  python: "Py",
  postgresql: "Pg",
  docker: "D",
  git: "Git",
  nextjs: "N",
  tailwind: "Tw",
  graphql: "GQL",
  kubernetes: "K8s",
  "github-actions": "GH",
  "react-router": "RR",
  "tanstack-query": "TQ",
  aws: "AWS",
  azure: "Az",
  gcp: "GCP",
  sql: "SQL",
  mysql: "My",
  sqlite: "SQL",
  redis: "Rd",
  prisma: "Pr",
  vue: "V",
  angular: "A",
  svelte: "S",
  npm: "npm",
  pnpm: "pn",
  vite: "V",
  zod: "Z",
};
export default function Learn() {
  const { id } = useParams();
  const [query, setQuery] = useState("");
  const [mentioned, setMentioned] = useState<string[]>([]);
  const [progress, setProgress] = useState<any[]>([]);
  useEffect(() => {
    api("/progress")
      .then(setProgress)
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (id)
      api("/projects/" + id + "/learning-context")
        .then((r) => setMentioned(r.mentioned))
        .catch(() => {});
    else setMentioned([]);
  }, [id]);
  const matches = searchLessons(query);
  const searching = query.trim().length > 0;
  const groups = id
    ? [
        {
          title: "Mentioned in chat",
          items: matches.filter((l) => mentioned.includes(l.id)),
        },
        {
          title: "More technologies",
          items: matches.filter((l) => !mentioned.includes(l.id)),
        },
      ]
    : [{ title: "", items: matches }];
  return (
    <div className="page">
      <h1>{id ? "Project learning" : "Lesson library"}</h1>
      <p className="lead">
        Learn the fundamentals of web development and related technologies.
      </p>
      <div className="lesson-search" role="search" aria-label="Lesson library">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          aria-label="Search lessons"
          placeholder="Search technologies or concepts..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("");
          }}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery("")}
          >
            <X size={16} />
          </button>
        )}
      </div>
      <p className="lesson-search-count" role="status" aria-live="polite">
        {searching
          ? `${matches.length} ${matches.length === 1 ? "lesson" : "lessons"} found`
          : `${lessons.length} technology lessons`}
      </p>
      {searching && matches.length === 0 && (
        <div className="lesson-search-empty">
          <h2>No matching lessons</h2>
          <p>Try a technology name such as React, Docker, or PostgreSQL.</p>
          <button onClick={() => setQuery("")}>Clear search</button>
        </div>
      )}
      {groups
        .filter((group) => !searching || group.items.length > 0)
        .map((group) => (
          <section key={group.title}>
            {group.title && <h2>{group.title}</h2>}
            {!group.items.length && (
              <p className="muted">
                Technologies mentioned in this project’s chat will appear here.
              </p>
            )}
            <div className="lesson-list">
              {group.items.map((l) => (
                <Link
                  key={l.id}
                  data-completed={progress.some(
                    (p) => p.topic === l.id && p.status === "completed",
                  )}
                  to={id ? `/lesson/${id}/${l.id}` : `/lesson/${l.id}`}
                  target={id ? "_blank" : undefined}
                >
                  <span className={"topic-icon topic-" + l.id}>
                    {marks[l.id] || l.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <h3>{l.name}</h3>
                    <p>{l.subtitle}</p>
                  </div>
                  <span className="lesson-state">
                    {progress.some(
                      (p) => p.topic === l.id && p.status === "completed",
                    ) ? (
                      <>
                        <Check size={16} /> Completed
                      </>
                    ) : (
                      "Read lesson"
                    )}
                  </span>
                  <span className="lesson-open" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
    </div>
  );
}
