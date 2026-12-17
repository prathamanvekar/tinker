import ThemeToggle from "../components/ThemeToggle";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { post } from "../api";
import Brand from "../components/Brand";
export default function Auth() {
  const register = location.pathname === "/register";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  return (
    <div className="auth-page">
      <div className="auth-brand">
        <Brand />
        <ThemeToggle />
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          try {
            await post("/auth/" + (register ? "register" : "login"), {
              email: email.trim(),
              password,
            });
            navigate("/app");
          } catch (e: any) {
            setError(e.message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <h1>{register ? "Create an account" : "Log in"}</h1>
        <p>
          {register
            ? "Create your local Tinker account."
            : "Log in to your local workspace."}
        </p>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete={register ? "new-password" : "current-password"}
            minLength={10}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <small>At least 10 characters.</small>
        </label>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button className="primary" disabled={busy}>
          {busy ? "Please wait…" : register ? "Create account" : "Log in"}
          <ArrowRight size={16} />
        </button>
        <p>
          {register ? "Already have an account?" : "New to Tinker?"}{" "}
          <Link to={register ? "/login" : "/register"}>
            {register ? "Log in" : "Create account"}
          </Link>
        </p>
        <small>Your Tinker account is separate from your Codex login.</small>
      </form>
    </div>
  );
}
