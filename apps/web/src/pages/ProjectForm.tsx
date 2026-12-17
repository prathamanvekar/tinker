import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { api } from "../api";
export default function ProjectForm({
  embedded = false,
  onConnected,
  onBusyChange,
}: {
  embedded?: boolean;
  onConnected?: (project: any) => void;
  onBusyChange?: (busy: boolean) => void;
} = {}) {
  const navigate = useNavigate();
  const { id: routeId } = useParams();
  const id = embedded ? undefined : routeId;
  const [form, setForm] = useState({
    name: "",
    description: "",
    url: "",
    directory: "",
    clone: false,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (id)
      api("/projects/" + id)
        .then((d) => setForm({ ...d.project, clone: false }))
        .catch((e) => setError(e.message));
  }, [id]);
  return (
    <div className={embedded ? "project-modal-content" : "page narrow"}>
      {!embedded && (
        <Link className="back" to="/app">
          ← Workspace
        </Link>
      )}
      {embedded ? (
        <h2 id="connect-project-title">Connect a project</h2>
      ) : (
        <h1>{id ? "Project settings" : "Connect a project"}</h1>
      )}
      <p>
        Work in an existing Git repository, or clone from GitHub into an empty
        directory.
      </p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          onBusyChange?.(true);
          setError("");
          try {
            const p = await api("/projects" + (id ? "/" + id : ""), {
              method: id ? "PATCH" : "POST",
              body: JSON.stringify(form),
            });
            if (onConnected) onConnected(p);
            else navigate("/app/projects/" + p._id + "/chat");
          } catch (e: any) {
            setError(e.message);
          } finally {
            setBusy(false);
            onBusyChange?.(false);
          }
        }}
      >
        {(["name", "description", "url", "directory"] as const).map((k) => (
          <label key={k}>
            {
              {
                name: "Project name",
                description: "Description (optional)",
                url: "GitHub HTTPS URL (optional for existing repository)",
                directory: "Absolute local repository directory",
              }[k]
            }
            <input
              autoFocus={embedded && k === "name"}
              required={k === "name" || k === "directory"}
              value={form[k]}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              placeholder={
                k === "directory"
                  ? "Absolute path to your repository"
                  : k === "url"
                    ? "https://github.com/owner/repository"
                    : ""
              }
            />
          </label>
        ))}
        {!id && (
          <label className="checkbox">
            <input
              type="checkbox"
              checked={form.clone}
              onChange={(e) => setForm({ ...form, clone: e.target.checked })}
            />{" "}
            Clone repository to this destination
          </label>
        )}
        <p className="muted">
          Cloning uses your existing Git credentials. Local changes are never
          pulled over automatically.
        </p>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button className="primary" disabled={busy}>
          {busy
            ? form.clone
              ? "Cloning with Git…"
              : "Checking repository…"
            : id
              ? "Save project"
              : form.clone
                ? "Clone and connect"
                : "Connect repository"}
        </button>
      </form>
      {id && (
        <details className="danger-zone">
          <summary>Remove project record</summary>
          <p>
            This removes Tinker messages and reports. The local repository stays
            on disk.
          </p>
          <button
            onClick={async () => {
              try {
                await api("/projects/" + id, { method: "DELETE" });
                navigate("/app");
              } catch (e: any) {
                setError(e.message);
              }
            }}
          >
            Remove from Tinker
          </button>
        </details>
      )}
    </div>
  );
}
