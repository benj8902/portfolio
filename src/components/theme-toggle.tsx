"use client";

import { useTheme } from "next-themes";
import { useHydrated } from "@/hooks/use-hydrated";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useHydrated();

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-text transition-colors hover:border-accent hover:text-accent"
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"}
    >
      {mounted && isDark ? (
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M10 2a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 13.5a1 1 0 0 1 1 1V18a1 1 0 1 1-2 0v-1.5a1 1 0 0 1 1-1ZM3 10a1 1 0 0 1 1-1h1.5a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1Zm11.5 0a1 1 0 0 1 1-1H17a1 1 0 1 1 0 2h-1.5a1 1 0 0 1-1-1ZM5.1 5.1a1 1 0 0 1 1.41 0l.71.71A1 1 0 1 1 5.81 7.2l-.71-.7a1 1 0 0 1 0-1.42Zm8.68 8.68a1 1 0 0 1 1.41 0l.71.71a1 1 0 1 1-1.41 1.41l-.71-.7a1 1 0 0 1 0-1.42ZM5.1 14.9a1 1 0 0 1 0-1.42l.71-.7a1 1 0 1 1 1.41 1.41l-.71.71a1 1 0 0 1-1.41 0Zm8.68-8.68a1 1 0 0 1 0-1.42l.71-.7a1 1 0 1 1 1.41 1.41l-.71.71a1 1 0 0 1-1.41 0ZM10 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M17.5 12.5A7.5 7.5 0 0 1 7.5 2.5a.75.75 0 0 0-1-1 9 9 0 1 0 11 11 .75.75 0 0 0-1-1Z" />
        </svg>
      )}
    </button>
  );
}
