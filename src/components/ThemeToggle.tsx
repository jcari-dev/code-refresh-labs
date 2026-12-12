import { setTheme, useTheme } from "../lib/theme.ts";

/** Switches between the dark and light themes. The icon shows the theme a click switches to. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={label}
      title={label}
      className={`items-center justify-center rounded-lg border border-line p-2 text-soft hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-emerald-700 ${className}`}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        {next === "light" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.45 1.45M16.95 16.95l1.45 1.45M5.6 18.4l1.45-1.45M16.95 7.05l1.45-1.45" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  );
}
