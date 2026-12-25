"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  ExternalLink,
  Film,
  Github,
  Globe2,
  Play,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { ProjectModal } from "@/components/ProjectModal";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  FLAGSHIP_PROJECTS,
  MORE_PROJECTS,
  PROJECT_CATEGORIES,
  type FlagshipProject,
  type ProjectCategory,
} from "@/data/portfolio";

function ProjectPreview({ project }: { project: FlagshipProject }) {
  if (project.previewKind === "image" && project.previewImage) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
        <Image
          src={project.previewImage}
          alt={`${project.title} dashboard preview`}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <span className="font-mono-tech absolute bottom-2.5 left-2.5 rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur">
          {project.badge}
        </span>
        {project.videoUrl && (
          <span className="font-mono-tech absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300 backdrop-blur">
            <Play className="h-2.5 w-2.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            Watch Reel
          </span>
        )}
      </div>
    );
  }

  if (project.previewKind === "ss-building") {
    return (
      <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-amber-500/25 bg-[#0C1018] p-4 text-slate-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(245,158,11,0.28),transparent_48%)]" />
        <div className="relative flex items-center justify-between text-[11px] font-mono-tech">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-amber-300">
            <Globe2 className="h-3 w-3" aria-hidden="true" />
            ssbuildingserviceslutonltd.co.uk
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] text-white">
            <Play className="h-2.5 w-2.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            Video Reel
          </span>
        </div>
        <div className="relative space-y-1.5">
          <p className="font-display text-xl font-bold leading-tight text-white">
            Home Extensions &amp; Loft Conversions
          </p>
          <p className="text-xs text-slate-300">
            Production UK contractor website • Quote flow • Real gallery
          </p>
        </div>
        <div className="relative flex items-center gap-2 font-mono-tech text-[10px] text-slate-300">
          <span className="rounded bg-white/10 px-2 py-0.5">1440px Desktop</span>
          <span className="rounded bg-white/10 px-2 py-0.5">390px Mobile</span>
          <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300">Live Client</span>
        </div>
      </div>
    );
  }

  if (project.previewKind === "naukri-rag") {
    return (
      <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-sky-500/25 bg-[#090F1A] p-4 text-slate-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.22),transparent_46%)]" />
        <div className="relative flex items-center justify-between text-[11px] font-mono-tech">
          <span className="inline-flex items-center gap-1.5 text-sky-300">
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            LangGraph Agentic Pipeline
          </span>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
            MCP Ready
          </span>
        </div>
        <div className="relative grid grid-cols-3 gap-2 font-mono-tech text-[10px]">
          <div className="rounded-lg border border-white/10 bg-white/5 p-2">
            <div className="text-sky-300">01 Guard</div>
            <div className="mt-1 text-slate-300">PII Mask + Defense</div>
          </div>
          <div className="rounded-lg border border-sky-400/30 bg-sky-500/10 p-2">
            <div className="text-sky-200">02 Vector</div>
            <div className="mt-1 text-slate-200">cos ≥ 0.4296</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-2">
            <div className="text-emerald-300">03 Expose</div>
            <div className="mt-1 text-slate-300">REST + MCP</div>
          </div>
        </div>
        <div className="relative font-mono-tech text-[10px] text-slate-400">
          all-MiniLM-L6-v2 • SQLite Checkpoint • Ungrounded Refusal
        </div>
      </div>
    );
  }

  if (project.previewKind === "code-review") {
    return (
      <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-amber-500/25 bg-[#0A0E17] p-4 text-slate-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(245,158,11,0.2),transparent_48%)]" />
        <div className="relative flex items-center justify-between text-[11px] font-mono-tech">
          <span className="inline-flex items-center gap-1.5 text-amber-300">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            PR Diff + Static Analyzers
          </span>
          <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-200">
            Score: 0–100
          </span>
        </div>
        <div className="relative rounded-lg border border-white/10 bg-black/45 p-2.5 font-mono-tech text-[10px] leading-relaxed">
          <p className="text-slate-400">+ ESLint • Pylint • Checkstyle • Cppcheck</p>
          <p className="text-emerald-300">✓ Gemini + Groq line-level refactor ready</p>
          <p className="text-sky-300">● Socket.io collaborative room synced</p>
        </div>
        <div className="relative font-mono-tech text-[10px] text-slate-400">
          GitHub OAuth 2.0 • PostgreSQL + Prisma • Docker
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-emerald-500/25 bg-[#081016] p-4 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_85%,rgba(16,185,129,0.22),transparent_50%)]" />
      <div className="relative flex items-center justify-between text-[11px] font-mono-tech">
        <span className="inline-flex items-center gap-1.5 text-emerald-300">
          <Film className="h-3.5 w-3.5" aria-hidden="true" />
          URL → Remotion Pipeline
        </span>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-200">
          ₹0 / Run
        </span>
      </div>
      <div className="relative flex items-center gap-2 font-mono-tech text-[10px]">
        <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1">Playwright</span>
        <ArrowRight className="h-3 w-3 text-emerald-400" aria-hidden="true" />
        <span className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-1 text-emerald-200">Remotion 3D</span>
        <ArrowRight className="h-3 w-3 text-emerald-400" aria-hidden="true" />
        <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1">FFmpeg</span>
      </div>
      <div className="relative font-mono-tech text-[10px] text-slate-300">
        NumPy DSP (-14 LUFS) • Dual 16:9 + 4:5 MP4 • GitHub Actions
      </div>
    </div>
  );
}

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(
    null
  );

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
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            01 / Shipped Work
          </p>
          <h2
            id="projects-heading"
            className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl"
          >
            Flagship Projects
          </h2>
          <p className="max-w-xl text-sm text-[var(--text-secondary)]">
            Click any project to inspect its system architecture flow, verified
            metrics, and production highlights.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] p-1.5 backdrop-blur"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-pill)] hover:text-[var(--text-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Flagship 2-column Bento grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <motion.article
            key={project.id}
            layout="position"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-reveal group flex"
          >
            <SpotlightCard tilt className="flex w-full flex-col justify-between gap-4 p-4 sm:p-5">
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
                    <span className="font-mono-tech text-[11px] font-medium uppercase tracking-wide text-[var(--accent-2)]">
                      {project.category}
                    </span>
                    <span className="font-mono-tech rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.metrics.map((m) => (
                      <span
                        key={m.label}
                        className="font-mono-tech rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-primary)]"
                      >
                        {m.value}{" "}
                        <span className="text-[var(--text-muted)]">{m.label}</span>
                      </span>
                    ))}
                  </div>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--surface-pill)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="rounded-md bg-[var(--surface-pill)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                        +{project.stack.length - 6}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card footer actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] transition hover:underline"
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
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-pill)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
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
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-hover)]"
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

      {/* Compact "More Shipped Projects" strip */}
      <div className="mt-12 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
            More Live Shipped Apps
          </h3>
          <span className="font-mono-tech text-xs text-[var(--text-muted)]">
            4 additional verified deployments
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MORE_PROJECTS.map((item) => (
            <SpotlightCard
              key={item.id}
              className="flex flex-col justify-between gap-4 p-4"
            >
              <div className="space-y-2">
                <h4 className="font-display text-sm font-bold text-[var(--text-primary)]">
                  {item.title}
                </h4>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.subtitle}
                </p>
                <div className="flex flex-wrap gap-1">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded bg-[var(--surface-pill)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-xs">
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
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
