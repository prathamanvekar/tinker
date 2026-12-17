import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
function apply(theme: string) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#1c2129" : "#f6f7fa");
}
function subscribe(callback: () => void) {
  const update = () => callback();
  const storage = (event: StorageEvent) => {
    if (event.key === "tinker-theme") {
      apply(event.newValue === "dark" ? "dark" : "light");
      callback();
    }
  };
  const media = matchMedia("(prefers-color-scheme: dark)");
  const system = () => {
    try {
      if (!localStorage.getItem("tinker-theme")) {
        apply(media.matches ? "dark" : "light");
        callback();
      }
    } catch {
      /* Keep session selection. */
    }
  };
  window.addEventListener("tinker-theme-change", update);
  window.addEventListener("storage", storage);
  media.addEventListener("change", system);
  return () => {
    window.removeEventListener("tinker-theme-change", update);
    window.removeEventListener("storage", storage);
    media.removeEventListener("change", system);
  };
}
export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme || "light",
  );
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    apply(next);
    try {
      localStorage.setItem("tinker-theme", next);
    } catch {
      /* Keep the theme for this page if storage is blocked. */
    }
    window.dispatchEvent(new Event("tinker-theme-change"));
  }
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={
        "Switch to " + (theme === "dark" ? "light" : "dark") + " mode"
      }
      title={"Switch to " + (theme === "dark" ? "light" : "dark") + " mode"}
    >
      {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
      <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}
