import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const KEY = "theme";
/** The browser bar colour for each theme, matching the page background. */
const BAR: Record<Theme, string> = { dark: "#121212", light: "#ffffff" };

// index.html applies a saved light theme before the first paint; dark is the default.
const current = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function setTheme(theme: Theme) {
  if (theme === "light") document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR[theme]);
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage can be blocked; the theme then lasts until the page reloads.
  }
  window.dispatchEvent(new Event("themechange"));
}

const subscribe = (onChange: () => void) => {
  window.addEventListener("themechange", onChange);
  return () => window.removeEventListener("themechange", onChange);
};

export const useTheme = () => useSyncExternalStore(subscribe, current);
