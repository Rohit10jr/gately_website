import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";

type Theme = "light" | "dark";

// Same key as the script in index.html, which sets the class before React loads
const STORAGE_KEY = "theme";
const listeners = new Set<() => void>();

const getTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const applyTheme = (theme: Theme) => {
  document.documentElement.classList.toggle("dark", theme === "dark");
  listeners.forEach((listener) => listener());
};

const savedTheme = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

// Until the visitor picks a theme, follow the device setting when it changes
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", (e) => {
    if (!savedTheme()) applyTheme(e.matches ? "dark" : "light");
  });

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

// Sun in dark mode, moon in light mode. All instances stay in sync.
export const ThemeToggle = ({ showLabel = false }: { showLabel?: boolean }) => {
  const theme = useSyncExternalStore(subscribe, getTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;
  const Icon = theme === "dark" ? SunIcon : MoonIcon;

  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Storage blocked: the choice lasts until the page is reloaded
        }
        applyTheme(next);
      }}
      aria-label={showLabel ? undefined : label}
      title={showLabel ? undefined : label}
      className="flex items-center gap-3 rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground"
    >
      <Icon className="h-6 w-6" aria-hidden="true" />
      {showLabel && <span>{label}</span>}
    </button>
  );
};
