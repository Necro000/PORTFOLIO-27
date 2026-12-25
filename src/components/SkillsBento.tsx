import { Bot, Code2, Database, Layout, Server } from "lucide-react";
import { SpotlightCard, type CardTint } from "@/components/SpotlightCard";
import { SKILL_GROUPS } from "@/data/portfolio";

const ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  ai: Bot,
  devops: Database,
};

const TINTS: CardTint[] = ["peach", "cobalt", "sage", "butter", "lilac"];

export function SkillsBento() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-8 space-y-1.5 border-b-2 border-[var(--border-ink)] pb-6">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
          02 / Engineering Matrix
        </p>
        <h2
          id="skills-heading"
          className="font-editorial text-4xl font-normal leading-none text-[var(--text-primary)] sm:text-5xl"
        >
          Skills &amp; <em className="italic">Tech Stack</em>
        </h2>
        <p className="max-w-xl pt-1 text-sm text-[var(--text-secondary)]">
          Production tools used across client web delivery, distributed backend
          storage, and autonomous agentic AI workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = ICONS[group.id] || Code2;
          const spanClass = idx < 2 ? "lg:col-span-3" : "lg:col-span-2";

          return (
            <SpotlightCard
              key={group.id}
              interactive
              tint={TINTS[idx % TINTS.length]}
              className={`flex flex-col gap-4 p-5 ${spanClass}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-editorial text-2xl font-normal leading-tight text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {group.description}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-lg border border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]"
                  >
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
