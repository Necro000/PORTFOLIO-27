"use client";

import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Eye,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ResumeModal } from "@/components/ResumeModal";
import { PROFILE } from "@/data/portfolio";

const DOSSIER_TINTS = [
  "var(--tint-cobalt)",
  "var(--tint-butter)",
  "var(--tint-sage)",
  "var(--tint-peach)",
];

const MARQUEE_ITEMS = [
  "NEXT.JS 15",
  "TYPESCRIPT",
  "LANGGRAPH",
  "MCP SERVERS",
  "POSTGRESQL",
  "AWS S3",
  "LIVE UK CLIENT",
  "IIT ROORKEE",
  "9+ SHIPPED APPS",
  "REMOTION + PLAYWRIGHT",
];

function formatIstTime(): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function HeroBento() {
  const [copied, setCopied] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    setIstTime(formatIstTime());
    const id = window.setInterval(() => setIstTime(formatIstTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onOpenResume = () => setResumeOpen(true);
    window.addEventListener("open-resume-modal", onOpenResume);
    return () => window.removeEventListener("open-resume-modal", onOpenResume);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="top" aria-label="Introduction" className="pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Masthead Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-[var(--border)] py-3">
          <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            <span>Issue 2027</span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
              Punjab, India
            </span>
            {istTime && (
              <>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1 text-[var(--accent-2)]">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {istTime} IST
                </span>
              </>
            )}
          </div>

          <div className="inline-flex -rotate-1 items-center gap-2 rounded-full border-2 border-[var(--border-ink)] bg-[var(--emerald-soft)] px-3.5 py-1 font-mono-tech text-[11px] font-bold tracking-wider text-[var(--emerald)] shadow-[var(--shadow-brutal-sm)]">
            <span className="status-pulse relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald)]" />
            {PROFILE.availability}
          </div>
        </div>

        {/* Main Editorial Split Stage */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Typography Statement */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              {PROFILE.name} — {PROFILE.role}
            </p>

            <h1 className="font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.65rem]">
              Crafting{" "}
              <em className="italic text-[var(--accent)]">full-stack</em> web
              apps &amp;{" "}
              <em className="italic text-[var(--accent-2)]">agentic AI</em>{" "}
              systems that ship.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.bio}
            </p>

            {/* Tactile Neo-Brutalist CTA Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="brutal-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-sm font-bold text-[var(--accent-ink)]"
              >
                View Shipped Work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="brutal-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--stamp-bg)] px-5 text-sm font-bold text-[var(--stamp-fg)]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                Preview Resume
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="Sohit_Kumar_Resume_ATS.pdf"
                aria-label="Download ATS resume PDF"
                className="brutal-btn inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-[var(--bg-elevated)] px-4 text-xs font-bold text-[var(--text-primary)]"
              >
                <Download className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                PDF
              </a>

              <button
                type="button"
                onClick={copyEmail}
                aria-label={`Copy email address ${PROFILE.email}`}
                title={`Copy ${PROFILE.email}`}
                className="brutal-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--bg-elevated)] px-4 font-mono-tech text-xs font-bold text-[var(--text-primary)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--emerald)]" aria-hidden="true" />
                    <span className="text-[var(--emerald)]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Neo-Brutalist Editorial Dossier Card */}
          <div className="lg:col-span-5">
            <div className="brutal-card brutal-card-lg overflow-hidden rounded-2xl">
              {/* Top masthead strip */}
              <div className="flex items-center justify-between border-b-2 border-[var(--border-ink)] bg-[var(--stamp-bg)] px-5 py-2.5 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[var(--stamp-fg)]">
                <span>Dossier // 2027</span>
                <span>★ IIT Roorkee</span>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                {/* Portrait header */}
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] shadow-[var(--shadow-brutal-sm)]">
                    {!photoError ? (
                      <Image
                        src={PROFILE.photoUrl}
                        alt={`${PROFILE.name} portrait`}
                        fill
                        sizes="80px"
                        priority
                        onError={() => setPhotoError(true)}
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="font-editorial flex h-full w-full items-center justify-center text-3xl italic text-[var(--accent)]">
                        {PROFILE.monogram}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-editorial truncate text-3xl leading-none text-[var(--text-primary)]">
                      {PROFILE.name}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                      Software Engineer • Full-Stack &amp; AI
                    </p>
                    <p className="font-mono-tech mt-1 text-[11px] text-[var(--text-muted)]">
                      Remote • Hybrid • Relocation
                    </p>
                  </div>
                </div>

                {/* 2x2 Color-Blocked Metric Tiles */}
                <div className="grid grid-cols-2 gap-3">
                  {PROFILE.heroMetrics.map((metric, idx) => (
                    <div
                      key={metric.label}
                      style={{ backgroundColor: DOSSIER_TINTS[idx % DOSSIER_TINTS.length] }}
                      className="rounded-xl border-2 border-[var(--border-ink)] p-3.5"
                    >
                      <p className="font-editorial text-2xl leading-none text-[var(--text-primary)]">
                        {metric.value}
                      </p>
                      <p className="font-mono-tech mt-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Editorial Terminal Footer */}
                <div className="flex items-center justify-between rounded-xl border-2 border-[var(--border-ink)] bg-[var(--terminal-bg)] px-4 py-2.5 font-mono-tech text-xs text-[var(--terminal-fg)]">
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--butter)]">$</span>
                    <span>status:</span>
                    <span className="font-bold text-[#4ADE80]">
                      ready_to_ship
                    </span>
                  </div>
                  <span className="text-[10px] opacity-70">VOL. 27</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Neo-Brutalist Editorial Marquee Ticker */}
      <div
        aria-hidden="true"
        className="marquee-wrap overflow-hidden border-y-2 border-[var(--border-ink)] bg-[var(--marquee-bg)] py-3 text-[var(--marquee-fg)]"
      >
        <div className="marquee-track font-mono-tech text-xs font-bold uppercase tracking-[0.22em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-5 px-5">
              <span>{item}</span>
              <span className="text-[var(--marquee-star)]">★</span>
            </span>
          ))}
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
