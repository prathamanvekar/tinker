import { useSyncExternalStore } from "react";
const key = "tinker-chat-display";
const defaults = { execution: false, usage: false };
let saved = "";
let value = defaults;
function get() {
  let raw = "";
  try {
    raw = localStorage.getItem(key) || "";
  } catch {
    /* Keep default display. */
  }
  if (raw !== saved) {
    saved = raw;
    try {
      const parsed = JSON.parse(raw);
      value = {
        execution: parsed.execution === true,
        usage: parsed.usage === true,
      };
    } catch {
      value = defaults;
    }
  }
  return value;
}
function subscribe(callback: () => void) {
  window.addEventListener("tinker-display-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("tinker-display-change", callback);
    window.removeEventListener("storage", callback);
  };
}
export function useDisplayPreferences() {
  return useSyncExternalStore(subscribe, get);
}
export function setDisplayPreference(
  name: "execution" | "usage",
  enabled: boolean,
) {
  const next = { ...get(), [name]: enabled };
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    value = next;
  }
  window.dispatchEvent(new Event("tinker-display-change"));
}
