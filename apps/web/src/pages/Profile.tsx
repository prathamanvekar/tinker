import { useEffect, useState } from "react";
import { api, post } from "../api";
import { LockKeyhole, Check } from "lucide-react";
export default function Profile() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  useEffect(() => {
    let live = true;
    api("/me")
      .then((user) => {
        if (live) setEmail(user.email);
      })
      .catch((e) => {
        if (live) setError(e.message);
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, []);
  function reset() {
    setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setEditing(false);
    setError("");
  }
  return (
    <main className="page profile-page">
      <h1>Profile</h1>
      <section className="profile-email">
        <span>Email</span>
        <p>{loading ? "Loading..." : email || "Unable to load email"}</p>
      </section>
      {!editing ? (
        <button
          disabled={loading || !email}
          onClick={() => {
            setSaved(false);
            setError("");
            setEditing(true);
          }}
        >
          <LockKeyhole size={15} />
          Change password
        </button>
      ) : (
        <form
          className="password-form"
          onSubmit={async (event) => {
            event.preventDefault();
            setError("");
            if (form.newPassword !== form.confirmPassword) {
              setError("New passwords do not match.");
              return;
            }
            setBusy(true);
            try {
              await post("/me/password", form);
              reset();
              setSaved(true);
            } catch (e: any) {
              setError(e.message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <h2>Change password</h2>
          {(["currentPassword", "newPassword", "confirmPassword"] as const).map(
            (field) => (
              <label key={field} htmlFor={field}>
                {
                  {
                    currentPassword: "Current password",
                    newPassword: "New password",
                    confirmPassword: "Confirm new password",
                  }[field]
                }
                <input
                  id={field}
                  type="password"
                  required
                  autoFocus={field === "currentPassword"}
                  autoComplete={
                    field === "currentPassword"
                      ? "current-password"
                      : "new-password"
                  }
                  minLength={field === "currentPassword" ? 1 : 10}
                  maxLength={field === "currentPassword" ? 128 : 72}
                  value={form[field]}
                  disabled={busy}
                  onChange={(e) =>
                    setForm({ ...form, [field]: e.target.value })
                  }
                />
                {field === "newPassword" && (
                  <small>At least 10 characters.</small>
                )}
              </label>
            ),
          )}
          <div className="profile-actions">
            <button className="primary" disabled={busy}>
              {busy ? "Saving..." : "Save password"}
            </button>
            <button type="button" disabled={busy} onClick={reset}>
              Cancel
            </button>
          </div>
        </form>
      )}
      {error && (
        <p className="error profile-feedback" role="alert">
          {error}
        </p>
      )}
      {saved && (
        <p className="profile-success" role="status">
          <Check size={16} />
          Password updated.
        </p>
      )}
    </main>
  );
}
