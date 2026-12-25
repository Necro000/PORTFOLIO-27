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
      <div className="mb-8 flex flex-col gap-3 border-b-2 border-[var(--border-ink)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-2)]">
            04 / Open Source
          </p>
          <h2
            id="github-heading"
            className="font-editorial text-4xl font-normal leading-none text-[var(--text-primary)] sm:text-5xl"
          >
            GitHub <em className="italic">Pulse</em>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--border-ink)] bg-[var(--emerald-soft)] px-3 py-1 text-[11px] font-bold text-[var(--emerald)]">
            <span
              className="h-2 w-2 rounded-full bg-[var(--emerald)]"
              aria-hidden="true"
            />
            {data.source === "live"
              ? "Live API • 1h cache"
              : "Verified Snapshot"}
          </span>
          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-bold text-[var(--text-primary)]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            @{data.username}
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Stats & language bar */}
        <SpotlightCard
          tint="cobalt"
          className="flex flex-col justify-between gap-6 p-5 lg:col-span-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] p-3.5">
              <p className="font-editorial text-5xl leading-none text-[var(--text-primary)]">
                {data.publicRepos}
              </p>
              <p className="font-mono-tech mt-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Public Repos
              </p>
            </div>
            <div className="rounded-xl border-2 border-[var(--border-ink)] bg-[var(--stamp-bg)] p-3.5 text-[var(--stamp-fg)]">
              <p className="font-editorial text-5xl leading-none">
                {data.topLanguages.length}
              </p>
              <p className="font-mono-tech mt-2 text-[10px] font-bold uppercase tracking-wider opacity-75">
                Core Langs
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--text-primary)]">
                Language Distribution
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                recent repos
              </span>
            </div>

            <div className="flex h-3.5 w-full overflow-hidden rounded-full border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)]">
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
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-[var(--border-ink)]"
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
          {data.recentRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <SpotlightCard
                interactive
                size="sm"
                className="flex h-full flex-col justify-between gap-3 p-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech inline-flex min-w-0 items-center gap-1.5 text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      <GitBranch
                        className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{repo.name}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[var(--border-ink)]"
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
