"use client";

import { Bot, Code2, Database, Layout, Server } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SKILL_GROUPS } from "@/data/portfolio";

const ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  ai: Bot,
  devops: Database,
};

const ACCENT_STYLES = {
  amber: {
    iconWrap: "bg-[var(--accent-soft)] text-[var(--accent)]",
    dot: "bg-[var(--accent)]",
  },
  cyan: {
    iconWrap: "bg-[var(--accent-2-soft)] text-[var(--accent-2)]",
    dot: "bg-[var(--accent-2)]",
  },
  emerald: {
    iconWrap: "bg-[var(--emerald-soft)] text-[var(--emerald)]",
    dot: "bg-[var(--emerald)]",
  },
};

export function SkillsBento() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          02 / Engineering Matrix
        </p>
        <h2
          id="skills-heading"
          className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl"
        >
          Skills &amp; Tech Stack
        </h2>
        <p className="max-w-xl text-sm text-[var(--text-secondary)]">
          Production tools used across client web delivery, distributed backend
          storage, and autonomous agentic AI workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = ICONS[group.id] || Code2;
          const styles = ACCENT_STYLES[group.accent];
          const spanClass =
            idx < 2 ? "lg:col-span-3" : "lg:col-span-2";

          return (
            <SpotlightCard
              key={group.id}
              className={`flex flex-col gap-4 p-5 ${spanClass}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {group.description}
                  </p>
                </div>
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${styles.iconWrap}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
                      aria-hidden="true"
                    />
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
