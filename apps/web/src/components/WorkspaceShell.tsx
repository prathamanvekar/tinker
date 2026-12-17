import ConnectProjectModal from "./ConnectProjectModal";
import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  Command,
  Plus,
  Folder,
  BookOpen,
  Activity,
  Settings,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import { api, post } from "../api";
import ThemeToggle from "./ThemeToggle";
export default function WorkspaceShell() {
  const [connecting, setConnecting] = useState(false);
  const [projects, setProjects] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    api("/me")
      .then(setUser)
      .catch((e) => setError(e.message));
    api("/projects")
      .then(setProjects)
      .catch(() => {});
  }, [location.pathname]);
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <div className="app-shell">
      {connecting && (
        <ConnectProjectModal
          onClose={() => setConnecting(false)}
          onConnected={(project) => {
            setProjects((current) => [
              project,
              ...current.filter((p) => p._id !== project._id),
            ]);
            setConnecting(false);
            navigate("/app/projects/" + project._id + "/chat");
          }}
        />
      )}
      <div className="mobile-bar">
        <Link to="/app">Tinker</Link>
        <button
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="workspace-sidebar"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <button
          className="sidebar-scrim"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        id="workspace-sidebar"
        className={"sidebar " + (open ? "is-open" : "")}
      >
        <Link to="/app" className="brand">
          <span className="brand-mark">
            <Command size={21} />
          </span>
          tinker<span className="brand-dot">.</span>
        </Link>
        <nav className="primary-nav" aria-label="Workspace">
          <NavLink to="/app" end>
            <LayoutDashboard size={18} />
            Overview
          </NavLink>
          <NavLink to="/app/learn">
            <BookOpen size={18} />
            Lesson library
          </NavLink>
        </nav>
        <div className="side-title">
          <span>Projects</span>
          <button
            type="button"
            className="icon-button"
            aria-label="Connect a project"
            title="Connect a project"
            onClick={() => {
              setOpen(false);
              setConnecting(true);
            }}
          >
            <Plus size={17} />
          </button>
        </div>
        <nav className="project-list" aria-label="Projects">
          {projects.map((p) => (
            <NavLink
              key={p._id}
              className={
                location.pathname.startsWith("/app/projects/" + p._id)
                  ? "active"
                  : ""
              }
              to={"/app/projects/" + p._id + "/chat"}
              title={p.name}
            >
              <Folder size={17} />
              <span>{p.name}</span>
            </NavLink>
          ))}
          {!projects.length && (
            <div className="sidebar-empty">
              No connected projects.
              <Link to="/app/new">Connect a repository</Link>
            </div>
          )}
        </nav>
        <div className="side-bottom">
          <nav aria-label="Tools">
            <NavLink to="/app/setup">
              <Activity size={18} />
              Local setup
            </NavLink>
            <NavLink to="/app/settings">
              <Settings size={18} />
              Settings
            </NavLink>
          </nav>
          <ThemeToggle />
          {user ? (
            <div className="sidebar-account">
              <Link
                to="/app/profile"
                className="profile-link"
                aria-label="Open profile"
              >
                <span className="account-avatar">
                  {user.email.slice(0, 1).toUpperCase()}
                </span>
                <span className="user-email" title={user.email}>
                  {user.email}
                </span>
              </Link>
              <button
                className="icon-button"
                title="Log out"
                aria-label="Log out"
                onClick={async () => {
                  await post("/logout");
                  navigate("/login");
                }}
              >
                <LogOut size={17} />
              </button>
            </div>
          ) : (
            <Link className="button" to="/login">
              Log in
            </Link>
          )}
        </div>
      </aside>
      <div className="app-main">
        {error && (
          <div className="notice">
            {error} <Link to="/login">Log in</Link> ·{" "}
            <Link to="/app/setup">Check setup</Link>
          </div>
        )}
        <div className="route-content" key={location.pathname}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
