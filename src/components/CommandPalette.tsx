"use client";

import {
  ArrowRight,
  Bot,
  Briefcase,
  Command,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Send,
  Sparkles,
  SunMoon,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { applyPortfolioTheme } from "@/components/ThemeToggle";
import { PROFILE } from "@/data/portfolio";

type PaletteTab = "commands" | "ai";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  icon: typeof ArrowRight;
  action: () => void;
}

interface AskResult {
  question: string;
  answer: string;
  source: string;
  tags: string[];
  relatedSection?: string;
}

const SUGGESTED_QUESTIONS = [
  "30-Second Executive Summary",
  "Why hire Sohit for Full-Stack?",
  "Why hire Sohit for Agentic AI?",
  "What AI projects has he built?",
  "Is he open to relocate?",
  "What's his backend stack?",
];

export function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();

  const [tab, setTab] = useState<PaletteTab>("commands");
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AskResult | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const closePalette = () => {
    dialogRef.current?.close();
  };

  const scrollTo = (selector: string) => {
    closePalette();
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const commands: CommandItem[] = [
    {
      id: "projects",
      label: "Go to Projects",
      hint: "Flagship & live apps",
      icon: ArrowRight,
      action: () => scrollTo("#projects"),
    },
    {
      id: "skills",
      label: "Go to Skills Matrix",
      hint: "Full-stack & AI stack",
      icon: Command,
      action: () => scrollTo("#skills"),
    },
    {
      id: "experience",
      label: "Go to Experience",
      hint: "Innovexis, IIT Roorkee, MCA",
      icon: Briefcase,
      action: () => scrollTo("#experience"),
    },
    {
      id: "copy-email",
      label: `Copy Email (${PROFILE.email})`,
      hint: "Clipboard",
      icon: Copy,
      action: async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email);
          setStatusNote("Copied sohit8844@gmail.com to clipboard.");
          setTimeout(() => setStatusNote(null), 2200);
        } catch {
          setStatusNote(PROFILE.email);
        }
      },
    },
    {
      id: "toggle-theme",
      label: "Toggle Dark / Light Theme",
      hint: "View Transition",
      icon: SunMoon,
      action: () => {
        const current =
          document.documentElement.dataset.theme === "light" ? "light" : "dark";
        applyPortfolioTheme(current === "dark" ? "light" : "dark");
        closePalette();
      },
    },
    {
      id: "preview-resume",
      label: "Preview ATS Resume (Inline PDF)",
      hint: "Modal Viewer",
      icon: FileText,
      action: () => {
        closePalette();
        window.dispatchEvent(new CustomEvent("open-resume-modal"));
      },
    },
    {
      id: "resume",
      label: "Download ATS Resume (PDF)",
      hint: "Sohit_Kumar_Resume_ATS.pdf",
      icon: Download,
      action: () => {
        const a = document.createElement("a");
        a.href = PROFILE.resumeUrl;
        a.download = "Sohit_Kumar_Resume_ATS.pdf";
        a.click();
        closePalette();
      },
    },
    {
      id: "github",
      label: "Open GitHub (@Necro000)",
      hint: "External",
      icon: Github,
      action: () => {
        window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        closePalette();
      },
    },
    {
      id: "linkedin",
      label: "Open LinkedIn Profile",
      hint: "External",
      icon: Linkedin,
      action: () => {
        window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        closePalette();
      },
    },
  ];

  const filteredCommands =
    tab === "commands" && query.trim()
      ? commands.filter(
          (c) =>
            c.label.toLowerCase().includes(query.toLowerCase()) ||
            c.hint.toLowerCase().includes(query.toLowerCase())
        )
      : commands;

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, tab]);

  useEffect(() => {
    const open = (nextTab: PaletteTab = "commands") => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      setTab(nextTab);
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => inputRef.current?.focus());
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) {
          dialogRef.current.close();
        } else {
          open("commands");
        }
      }
    };

    const onCustomOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ tab?: PaletteTab }>).detail;
      open(detail?.tab === "ai" ? "ai" : "commands");
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  // Fallback light-dismiss for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const askQuestion = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setTab("ai");
    setQuery(trimmed);
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as {
        answer?: string;
        source?: string;
        tags?: string[];
        relatedSection?: string;
      };
      setAiResult({
        question: trimmed,
        answer:
          data.answer ||
          "Sohit Kumar is a Full-Stack Developer & Agentic AI Engineer available immediately.",
        source: data.source || "grounded-local",
        tags: data.tags || [],
        relatedSection: data.relatedSection,
      });
    } catch {
      setAiResult({
        question: trimmed,
        answer:
          "Reach Sohit directly at sohit8844@gmail.com or explore the Projects and Experience sections.",
        source: "offline-fallback",
        tags: ["Contact"],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;

    if (tab === "commands") {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredCommands.length ? (prev + 1) % filteredCommands.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredCommands.length
            ? (prev - 1 + filteredCommands.length) % filteredCommands.length
            : 0
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = filteredCommands[selectedIndex];
        if (item) {
          item.action();
        } else if (query.trim()) {
          void askQuestion(query);
        }
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      void askQuestion(query);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      className="portfolio-dialog w-[min(94vw,42rem)] overflow-hidden"
    >
      <div className="flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border-ink)] bg-[var(--modal-header-bg)] px-4 py-3">
          <div className="flex items-center gap-2">
            <h1 id={titleId} className="sr-only">
              Command Palette and Recruiter AI Assistant
            </h1>
            <button
              type="button"
              onClick={() => setTab("commands")}
              aria-pressed={tab === "commands"}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                tab === "commands"
                  ? "border-[var(--border-ink)] bg-[var(--stamp-bg)] text-[var(--stamp-fg)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              Commands
            </button>
            <button
              type="button"
              onClick={() => setTab("ai")}
              aria-pressed={tab === "ai"}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                tab === "ai"
                  ? "border-[var(--border-ink)] bg-[var(--accent-2-soft)] text-[var(--accent-2)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Ask AI
            </button>
          </div>

          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
            className="brutal-btn inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Unified search / question input */}
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3">
          {tab === "ai" ? (
            <Bot className="h-4 w-4 shrink-0 text-[var(--accent-2)]" aria-hidden="true" />
          ) : (
            <Command className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          )}
          <input
            ref={inputRef}
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={
              tab === "ai"
                ? "Ask anything about Sohit (projects, stack, relocation)..."
                : "Type a command or search..."
            }
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          {tab === "ai" && (
            <button
              type="button"
              disabled={loading || !query.trim()}
              onClick={() => void askQuestion(query)}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-[var(--accent)] px-3 text-xs font-semibold text-[var(--accent-ink)] disabled:opacity-50"
            >
              <Send className="h-3 w-3" aria-hidden="true" />
              Ask
            </button>
          )}
        </div>

        {statusNote && (
          <div className="border-b border-[var(--border)] bg-[var(--emerald-soft)] px-4 py-2 text-xs font-medium text-[var(--emerald)]">
            {statusNote}
          </div>
        )}

        {/* Body */}
        <div className="max-h-[26rem] overflow-y-auto p-3">
          {tab === "commands" ? (
            <div className="space-y-1">
              {filteredCommands.map((cmd, idx) => {
                const Icon = cmd.icon;
                const active = idx === selectedIndex;
                return (
                  <button
                    key={cmd.id}
                    type="button"
                    onClick={cmd.action}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-pill)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium">
                      <Icon
                        className={`h-4 w-4 ${active ? "text-[var(--accent)]" : "text-[var(--text-muted)]"}`}
                        aria-hidden="true"
                      />
                      {cmd.label}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      {cmd.hint}
                    </span>
                  </button>
                );
              })}

              {filteredCommands.length === 0 && (
                <div className="space-y-3 p-4 text-center">
                  <p className="text-xs text-[var(--text-secondary)]">
                    No matching command found.
                  </p>
                  <button
                    type="button"
                    onClick={() => void askQuestion(query)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-ink)]"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Ask Recruiter AI: &ldquo;{query}&rdquo;
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 p-1">
              <div className="space-y-2">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Suggested Recruiter Questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void askQuestion(q)}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-hover)]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {loading && (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-xs text-[var(--text-secondary)]">
                  Checking Sohit&apos;s verified engineering profile...
                </div>
              )}

              {!loading && aiResult && (
                <div className="space-y-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      {aiResult.question}
                    </p>
                    <span className="font-mono-tech rounded-full bg-[var(--accent-2-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-2)]">
                      {aiResult.source === "groq"
                        ? "Groq Live AI"
                        : "Grounded Resume AI"}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {aiResult.answer}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {aiResult.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] text-[var(--text-primary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {aiResult.relatedSection && (
                      <button
                        type="button"
                        onClick={() => scrollTo(aiResult.relatedSection!)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                      >
                        Jump to section
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] px-4 py-2 font-mono-tech text-[10px] font-bold text-[var(--text-secondary)]">
          <span>↑↓ Navigate • Enter Run • Esc Close</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </dialog>
  );
}
