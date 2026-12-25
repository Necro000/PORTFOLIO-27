import { Award, GraduationCap, Languages, Sparkles } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  ACHIEVEMENTS,
  SPOKEN_LANGUAGES,
  TIMELINE_ITEMS,
  TRAININGS,
} from "@/data/portfolio";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-8 space-y-1.5 border-b-2 border-[var(--border-ink)] pb-6">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
          03 / Background
        </p>
        <h2
          id="experience-heading"
          className="font-editorial text-4xl font-normal leading-none text-[var(--text-primary)] sm:text-5xl"
        >
          Experience &amp; <em className="italic">Credentials</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Vertical editorial ink spine */}
        <div className="relative space-y-5 pl-8 lg:col-span-8">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-[var(--border-ink)]"
          />

          {TIMELINE_ITEMS.map((item) => {
            const isWork =
              item.type === "experience" || item.type === "freelance";

            return (
              <div key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-6 h-3.5 w-3.5 rotate-45 border-2 border-[var(--border-ink)]"
                  style={{
                    backgroundColor: isWork
                      ? "var(--accent)"
                      : "var(--butter)",
                  }}
                />

                <SpotlightCard interactive size="sm" className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="font-editorial text-2xl font-normal leading-tight text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="text-sm font-semibold text-[var(--text-secondary)]">
                        {item.organization}
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-1.5 sm:items-end">
                      <span className="font-mono-tech text-[11px] font-semibold text-[var(--text-muted)]">
                        {item.period}
                      </span>
                      {item.badge && (
                        <span
                          className={`font-mono-tech rounded-full border border-[var(--border-ink)] px-2.5 py-0.5 text-[10px] font-bold ${
                            isWork
                              ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                              : "bg-[var(--accent-2-soft)] text-[var(--text-primary)]"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.details.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Companion color-blocked credentials bento */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <SpotlightCard tint="butter" size="sm" className="space-y-3 p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
              <h3 className="font-editorial text-2xl text-[var(--text-primary)]">
                Trainings &amp; Workshops
              </h3>
            </div>
            <div className="space-y-2.5">
              {TRAININGS.map((t) => (
                <div
                  key={t.title}
                  className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-elevated)] p-3"
                >
                  <p className="text-xs font-bold text-[var(--text-primary)]">
                    {t.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    {t.org}
                  </p>
                  <p className="font-mono-tech mt-1 text-[10px] text-[var(--text-muted)]">
                    {t.period}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard tint="peach" size="sm" className="space-y-3 p-5">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
              <h3 className="font-editorial text-2xl text-[var(--text-primary)]">
                Achievements
              </h3>
            </div>
            <div className="space-y-2.5">
              {ACHIEVEMENTS.map((a) => (
                <div
                  key={a.event}
                  className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-elevated)] p-3"
                >
                  <p className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                    {a.rank}
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[var(--text-primary)]">
                    {a.event}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">{a.org}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard tint="sage" size="sm" className="space-y-3 p-5">
            <div className="flex items-center gap-2">
              <Languages className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
              <h3 className="font-editorial text-2xl text-[var(--text-primary)]">
                Languages
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {SPOKEN_LANGUAGES.map((lang) => (
                <span
                  key={lang.name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs"
                >
                  <span className="font-bold text-[var(--text-primary)]">
                    {lang.name}
                  </span>
                  <span className="text-[var(--text-muted)]">• {lang.level}</span>
                </span>
              ))}
            </div>
            <p className="inline-flex items-center gap-1.5 pt-1 text-[11px] font-medium text-[var(--text-secondary)]">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              Verified academic &amp; credential record
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
