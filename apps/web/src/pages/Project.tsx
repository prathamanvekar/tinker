import { useState, useEffect, lazy, Suspense } from "react";
import { Link, NavLink, useParams } from "react-router-dom";
import { Folder, Settings, Terminal, BookOpen, GitBranch } from "lucide-react";
import { api } from "../api";
import Chat from "../Chat";
const Compatibility = lazy(() => import("../Compatibility"));
import Learn from "./Learn";
export default function Project() {
  const { id, tab = "chat" } = useParams();
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const load = () =>
    api("/projects/" + id)
      .then(setData)
      .catch((e) => setError(e.message));
  useEffect(() => {
    void load();
  }, [id]);
  return (
    <>
      <div className="project-header">
        <div>
          <Folder size={18} />
          <strong>{data?.project.name || "Project"}</strong>
          <span className="muted">{data?.repo.branch || data?.repo.state}</span>
          <Link to={"/app/projects/" + id + "/edit"} aria-label="Edit project">
            <Settings size={17} />
          </Link>
        </div>
        <nav>
          {["chat", "learn", "compatibility"].map((t) => (
            <NavLink key={t} to={"/app/projects/" + id + "/" + t}>
              {t === "chat" ? (
                <Terminal size={16} />
              ) : t === "learn" ? (
                <BookOpen size={16} />
              ) : (
                <GitBranch size={16} />
              )}{" "}
              {t[0].toUpperCase() + t.slice(1)}
            </NavLink>
          ))}
        </nav>
      </div>
      {error && <p className="error">{error}</p>}
      {data?.repo.error && (
        <p className="notice">Repository: {data.repo.error}</p>
      )}
      {data &&
        (tab === "learn" ? (
          <Learn />
        ) : tab === "compatibility" ? (
          <Suspense
            fallback={
              <p className="page" role="status">
                Loading compatibility...
              </p>
            }
          >
            <Compatibility id={id!} />
          </Suspense>
        ) : (
          <Chat key={id} id={id!} data={data} refresh={load} />
        ))}
    </>
  );
}
