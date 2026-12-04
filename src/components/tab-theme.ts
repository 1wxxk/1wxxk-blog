"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark" | "system";
type ResolvedTheme = Exclude<Theme, "system">;

declare global {
  interface Window {
    __tabTheme?: {
      get(): Theme;
      resolved(): ResolvedTheme;
      apply(): void;
      set(theme: Theme): void;
    };
  }
}

function subscribe(notify: () => void) {
  window.addEventListener("tab-theme-change", notify);
  return () => window.removeEventListener("tab-theme-change", notify);
}

function getSnapshot(): ResolvedTheme {
  return (
    window.__tabTheme?.resolved() ??
    (document.documentElement.classList.contains("dark") ? "dark" : "light")
  );
}

function getServerSnapshot(): undefined {
  return undefined;
}

function setTheme(theme: Theme) {
  window.__tabTheme?.set(theme);
}

export function useTheme() {
  const resolvedTheme = useSyncExternalStore<ResolvedTheme | undefined>(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  return { resolvedTheme, setTheme };
}
