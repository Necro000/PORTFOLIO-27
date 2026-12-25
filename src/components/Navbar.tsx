"use client";

import { Command, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { id: "projects", href: "#projects", label: "Work" },
  { id: "skills", href: "#skills", label: "Stack" },
  { id: "experience", href: "#experience", label: "Archive" },
  { id: "contact", href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openCommandPalette = () => {
    setMobileOpen(false);
    window.dispatchEvent(
      new CustomEvent("open-command-palette", { detail: { tab: "ai" } })
    );
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--surface-glass)] px-3.5 py-2 backdrop-blur-md shadow-[var(--shadow-brutal-sm)]"
      >
        <a
          href="#top"
          onClick={() => setActiveId("")}
          className="brutal-btn font-editorial inline-flex h-9 items-center rounded-xl bg-[var(--stamp-bg)] px-3 text-xl italic font-normal leading-none text-[var(--stamp-fg)]"
        >
          SK<span className="text-[var(--accent)] not-italic font-sans font-black">.</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`relative rounded-xl px-3.5 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--butter-soft)]"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="brutal-btn inline-flex h-9 items-center gap-2 rounded-xl bg-[var(--accent-2-soft)] px-3 text-xs font-bold text-[var(--text-primary)]"
            aria-label="Open command palette and AI assistant"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-2)]" aria-hidden="true" />
            <span className="hidden sm:inline">Ask AI</span>
            <kbd className="font-mono-tech hidden rounded border border-[var(--border-ink)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10px] font-bold sm:inline">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="brutal-btn inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--surface-glass)] p-2 backdrop-blur-md shadow-[var(--shadow-brutal-sm)] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveId(link.id);
                  setMobileOpen(false);
                }}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                  activeId === link.id
                    ? "border-2 border-[var(--border-ink)] bg-[var(--butter-soft)] text-[var(--text-primary)]"
                    : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
