"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export function applyPortfolioTheme(next: Theme) {
  const apply = () => {
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: next }));
  };

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => unknown;
  };

  if (!prefersReduced && typeof doc.startViewTransition === "function") {
    doc.startViewTransition(apply);
  } else {
    apply();
  }
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const sync = () => {
      const current =
        document.documentElement.dataset.theme === "light" ? "light" : "dark";
      setTheme(current);
    };
    sync();

    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<Theme>).detail;
      if (detail === "light" || detail === "dark") setTheme(detail);
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === "portfolio-theme" && (e.newValue === "light" || e.newValue === "dark")) {
        document.documentElement.dataset.theme = e.newValue;
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute("content", e.newValue);
        setTheme(e.newValue);
      }
    };

    window.addEventListener("portfolio-theme-change", onCustom);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("portfolio-theme-change", onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    applyPortfolioTheme(next);
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-pill)] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] ${className}`}
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[var(--accent-2)]" aria-hidden="true" />
      )}
    </button>
  );
}
