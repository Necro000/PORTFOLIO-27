"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  ExternalLink,
  Film,
  Github,
  Play,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { ProjectModal } from "@/components/ProjectModal";
import { SpotlightCard, type CardTint } from "@/components/SpotlightCard";
import {
  FLAGSHIP_PROJECTS,
  MORE_PROJECTS,
  PROJECT_CATEGORIES,
  type FlagshipProject,
  type ProjectCategory,
} from "@/data/portfolio";

const CARD_TINTS: CardTint[] = [
  "peach",
  "cobalt",
  "sage",
  "butter",
  "lilac",
  "sage",
];

const COMPACT_TINTS: CardTint[] = ["butter", "cobalt", "peach", "sage"];

function ProjectPreview({ project }: { project: FlagshipProject }) {
  if (project.previewKind === "image" && project.previewImage) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border-2 border-[var(--border-ink)] bg-[#141210]">
        <Image
          src={project.previewImage}
          alt={`${project.title} dashboard preview`}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <span className="font-mono-tech absolute bottom-2.5 left-2.5 rounded-full border-2 border-[#141210] bg-[var(--butter)] px-2.5 py-0.5 text-[10px] font-bold text-[#141210]">
          {project.badge}
        </span>
        {project.videoUrl && (
          <span className="font-mono-tech absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border-2 border-[#141210] bg-[#FFFDF8] px-2.5 py-0.5 text-[10px] font-bold text-[#141210]">
            <Play
              className="h-2.5 w-2.5 fill-[#E85D2A] text-[#E85D2A]"
              aria-hidden="true"
            />
            Watch Reel
          </span>
        )}
      </div>
    );
  }

  if (project.previewKind === "naukri-rag") {
    return (
      <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border-2 border-[var(--border-ink)] bg-[#141210] p-4 text-[#F5F0E6]">
        <div className="flex items-center justify-between text-[11px] font-mono-tech">
          <span className="inline-flex items-center gap-1.5 text-[#76B2FF]">
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            LangGraph Agentic Pipeline
          </span>
          <span className="rounded-full border border-[#F7D86A]/45 bg-[#F7D86A]/15 px-2 py-0.5 text-[10px] font-bold text-[#F7D86A]">
            MCP Ready
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 font-mono-tech text-[10px]">
          <div className="rounded-lg border border-white/15 bg-white/5 p-2">
            <div className="text-[#76B2FF]">01 Guard</div>
            <div className="mt-1 text-[#C6BCAD]">PII Mask + Defense</div>
          </div>
          <div className="rounded-lg border border-[#F7D86A]/45 bg-[#F7D86A]/10 p-2">
            <div className="text-[#F7D86A]">02 Vector</div>
            <div className="mt-1 text-[#F5F0E6]">cos ≥ 0.4296</div>
          </div>
          <div className="rounded-lg border border-white/15 bg-white/5 p-2">
            <div className="text-[#4ADE80]">03 Expose</div>
            <div className="mt-1 text-[#C6BCAD]">REST + MCP</div>
          </div>
        </div>
        <div className="font-mono-tech text-[10px] text-[#C6BCAD]">
          all-MiniLM-L6-v2 • SQLite Checkpoint • Ungrounded Refusal
        </div>
      </div>
    );
  }

  if (project.previewKind === "code-review") {
    return (
      <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border-2 border-[var(--border-ink)] bg-[#141210] p-4 text-[#F5F0E6]">
        <div className="flex items-center justify-between text-[11px] font-mono-tech">
          <span className="inline-flex items-center gap-1.5 text-[#F7D86A]">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            PR Diff + Static Analyzers
          </span>
          <span className="rounded-full bg-[#F06D3B]/20 px-2 py-0.5 text-[10px] text-[#F06D3B]">
            Score: 0–100
          </span>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/40 p-2.5 font-mono-tech text-[10px] leading-relaxed">
          <p className="text-[#C6BCAD]">+ ESLint • Pylint • Checkstyle • Cppcheck</p>
          <p className="text-[#4ADE80]">✓ Gemini + Groq line-level refactor</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border-2 border-[var(--border-ink)] bg-[#141210] p-4 text-[#F5F0E6]">
      <div className="flex items-center justify-between text-[11px] font-mono-tech">
        <span className="inline-flex items-center gap-1.5 text-[#4ADE80]">
          <Film className="h-3.5 w-3.5" aria-hidden="true" />
          URL → Remotion Pipeline
        </span>
        <span className="rounded-full border border-[#4ADE80]/40 bg-[#4ADE80]/15 px-2 py-0.5 text-[10px] font-bold text-[#4ADE80]">
          ₹0 / Run
        </span>
      </div>
      <div className="flex items-center gap-2 font-mono-tech text-[10px]">
        <span className="rounded-md border border-white/20 bg-white/5 px-2 py-1">
          Playwright
        </span>
        <ArrowRight className="h-3 w-3 text-[#F7D86A]" aria-hidden="true" />
        <span className="rounded-md border border-[#F7D86A]/45 bg-[#F7D86A]/15 px-2 py-1 text-[#F7D86A]">
          Remotion 3D
        </span>
        <ArrowRight className="h-3 w-3 text-[#F7D86A]" aria-hidden="true" />
        <span className="rounded-md border border-white/20 bg-white/5 px-2 py-1">
          FFmpeg
        </span>
      </div>
      <div className="font-mono-tech text-[10px] text-[#C6BCAD]">
        NumPy DSP (-14 LUFS) • Dual 16:9 + 4:5 MP4 • GitHub Actions
      </div>
    </div>
  );
}

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] =
    useState<FlagshipProject | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      {/* Editorial Section Masthead */}
      <div className="mb-8 flex flex-col gap-5 border-b-2 border-[var(--border-ink)] pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
            01 / Shipped Archive
          </p>
          <h2
            id="projects-heading"
            className="font-editorial text-4xl font-normal leading-none text-[var(--text-primary)] sm:text-5xl"
          >
            Selected <em className="italic">Work</em>
          </h2>
          <p className="max-w-xl pt-1 text-sm text-[var(--text-secondary)]">
            Inspect any monograph below for interactive architecture diagrams,
            AI pipeline simulators, and live deployments.
          </p>
        </div>

        {/* Neo-Brutalist Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`brutal-btn rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ivory Serif Signature: Hairline Editorial Index List */}
      <div className="mb-10 divide-y divide-[var(--border)] border-b border-[var(--border)]">
        {filteredProjects.map((project, idx) => (
          <button
            key={`idx-${project.id}`}
            type="button"
            onClick={() => setSelectedProject(project)}
            className="editorial-row flex w-full flex-wrap items-center justify-between gap-3 py-3.5 text-left"
          >
            <div className="flex min-w-0 items-baseline gap-4">
              <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-editorial truncate text-xl text-[var(--text-primary)] sm:text-2xl">
                {project.title}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="font-mono-tech hidden rounded-full border border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--text-secondary)] sm:inline">
                {project.badge}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--text-primary)]">
                Inspect
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* 2-Column Color-Blocked Neo-Brutalist Showcase Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            layout="position"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-reveal group flex"
          >
            <SpotlightCard
              interactive
              tint={CARD_TINTS[idx % CARD_TINTS.length]}
              className="flex w-full flex-col justify-between gap-4 p-4 sm:p-5"
            >
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect architecture for ${project.title}`}
                  className="block w-full text-left focus-visible:outline-offset-4"
                >
                  <ProjectPreview project={project} />
                </button>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                      {String(idx + 1).padStart(2, "0")} — {project.category}
                    </span>
                    <span className="font-mono-tech rounded-full border border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--text-primary)]">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl font-normal leading-tight text-[var(--text-primary)] sm:text-[1.85rem]">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  {/* Metric Stamps */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.metrics.map((m) => (
                      <span
                        key={m.label}
                        className="font-mono-tech rounded-lg border border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--text-primary)]"
                      >
                        {m.value}{" "}
                        <span className="font-normal text-[var(--text-muted)]">
                          {m.label}
                        </span>
                      </span>
                    ))}
                  </div>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]/75 px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]/75 px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                        +{project.stack.length - 6}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--border-ink)]/20 pt-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)] underline decoration-[var(--accent)] decoration-2 underline-offset-4 transition hover:text-[var(--accent)]"
                >
                  Inspect Architecture
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-btn inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--bg-elevated)] px-2.5 text-xs font-bold text-[var(--text-primary)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-btn inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 text-xs font-bold text-[var(--accent-ink)]"
                    >
                      Live
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </motion.article>
        ))}
      </div>

      {/* Color-Blocked "More Live Shipped Apps" Strip */}
      <div className="mt-14 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-3">
          <h3 className="font-editorial text-2xl text-[var(--text-primary)] sm:text-3xl">
            More Live <em className="italic">Deployments</em>
          </h3>
          <span className="font-mono-tech text-xs font-semibold text-[var(--text-muted)]">
            4 additional verified apps
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MORE_PROJECTS.map((item, idx) => (
            <SpotlightCard
              key={item.id}
              interactive
              size="sm"
              tint={COMPACT_TINTS[idx % COMPACT_TINTS.length]}
              className="flex flex-col justify-between gap-4 p-4"
            >
              <div className="space-y-2">
                <h4 className="font-editorial text-xl leading-tight text-[var(--text-primary)]">
                  {item.title}
                </h4>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.subtitle}
                </p>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded border border-[var(--border-ink)]/50 bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-ink)]/20 pt-2.5 text-xs font-bold">
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--text-primary)] underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-[var(--accent)]"
                >
                  Live Demo
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  GitHub
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
