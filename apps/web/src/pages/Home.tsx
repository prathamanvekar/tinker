import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Plus, Folder, BookOpen, Activity } from "lucide-react";
import { api, post } from "../api";
export default function Home() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [projects, setProjects] = useState<any[]>([]);
  useEffect(() => {
    api("/projects")
      .then(setProjects)
      .catch(() => {});
  }, []);
  return (
    <div className="page">
      <div className="page-top">
        <span>Workspace</span>
      </div>
      <h1>Projects</h1>
      <p className="lead">
        Connect a Git repository to use coding chat, lessons, and compatibility
        checks.
      </p>
      <div className="overview-actions">
        <Link to="/app/new" className="primary button">
          <Plus size={18} /> Connect a project
        </Link>
        <button
          onClick={async () => {
            try {
              const p = await post("/example");
              navigate("/app/projects/" + p._id + "/compatibility");
            } catch (e: any) {
              setError(e.message);
            }
          }}
        >
          Open included service example
        </button>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {projects.length > 0 && (
        <section className="workspace-projects">
          <h2>Your projects</h2>
          {projects.map((p) => (
            <Link key={p._id} to={"/app/projects/" + p._id + "/chat"}>
              <Folder size={18} />
              <span>
                <strong>{p.name}</strong>
                <small>{p.description || p.directory}</small>
              </span>
              <ArrowRight size={17} />
            </Link>
          ))}
        </section>
      )}
      <div className="home-sections">
        <section>
          <BookOpen size={28} />
          <h2>Technology lessons</h2>
          <p>Read explanations and practice with interactive examples.</p>
          <Link to="/app/learn">
            Browse the library <ArrowRight size={16} />
          </Link>
        </section>
        <section>
          <Activity size={28} />
          <h2>Local setup</h2>
          <p>Check Git, MongoDB, and your local Codex installation.</p>
          <Link to="/app/setup">
            Check local setup <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
