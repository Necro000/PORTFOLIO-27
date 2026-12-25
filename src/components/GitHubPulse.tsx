import { ArrowUpRight, GitBranch, Github, Star } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { getLanguageColor, type GitHubPulseData } from "@/lib/github";

export function GitHubPulse({ data }: { data: GitHubPulseData }) {
  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-2)]">
            04 / Open Source
          </p>
          <h2
            id="github-heading"
            className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl"
          >
            GitHub Pulse
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-pill)] px-3 py-1 text-[11px] text-[var(--text-secondary)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
              aria-hidden="true"
            />
            {data.source === "live"
              ? "Live GitHub API • 1h cache"
              : "Verified Snapshot"}
          </span>
          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass)] px-3.5 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-hover)]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            @{data.username}
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Stats & language bar */}
        <SpotlightCard className="flex flex-col justify-between gap-6 p-5 lg:col-span-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
              <p className="font-display text-3xl font-bold text-[var(--text-primary)]">
                {data.publicRepos}
              </p>
              <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-wide text-[var(--text-muted)]">
                Public Repos
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
              <p className="font-display text-3xl font-bold text-[var(--accent)]">
                {data.topLanguages.length}
              </p>
              <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-wide text-[var(--text-muted)]">
                Core Langs
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-primary)]">
                Language Distribution
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                recent repos
              </span>
            </div>

            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              {data.topLanguages.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${lang.percent}%`,
                    backgroundColor: lang.color,
                  }}
                  title={`${lang.name}: ${lang.percent}%`}
                />
              ))}
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
              {data.topLanguages.map((lang) => (
                <span
                  key={lang.name}
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: lang.color }}
                    aria-hidden="true"
                  />
                  <span>{lang.name}</span>
                  <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    {lang.percent}%
                  </span>
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Recent repositories grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
          {data.recentRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <SpotlightCard className="flex h-full flex-col justify-between gap-3 p-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech inline-flex min-w-0 items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      <GitBranch className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                      <span className="truncate">{repo.name}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: getLanguageColor(repo.language) }}
                      aria-hidden="true"
                    />
                    {repo.language}
                  </span>
                  {repo.stars > 0 && (
                    <span className="font-mono-tech inline-flex items-center gap-1">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      {repo.stars}
                    </span>
                  )}
                </div>
              </SpotlightCard>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
