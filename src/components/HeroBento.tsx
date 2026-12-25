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
import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ResumeModal } from "@/components/ResumeModal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PROFILE } from "@/data/portfolio";

function MagneticButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.8 });
  const springY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.8 });

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(Math.max(-6, Math.min(6, dx * 6)));
    y.set(Math.max(-6, Math.min(6, dy * 6)));
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x: springX, y: springY }}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] shadow-lg shadow-amber-500/20 transition hover:brightness-105"
    >
      {children}
    </motion.a>
  );
}

const METRIC_ACCENTS = {
  amber: "text-[var(--accent)]",
  cyan: "text-[var(--accent-2)]",
  emerald: "text-[var(--emerald)]",
};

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
    <section
      id="top"
      aria-label="Introduction"
      className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left editorial hero */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between gap-6 lg:col-span-7"
        >
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--emerald-soft)] px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[var(--emerald)] font-mono-tech">
              <span className="status-pulse relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald)]" />
              {PROFILE.availability}
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl font-bold leading-[1.06] text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem]">
                I build full-stack web apps &amp;{" "}
                <span className="text-[var(--accent)]">agentic AI</span> systems
                that ship.
              </h1>
              <p className="font-mono-tech text-sm font-medium text-[var(--accent-2)]">
                {PROFILE.name} — {PROFILE.role}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="#projects">
              View Shipped Work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-glass)] px-4 text-sm font-medium text-[var(--text-primary)] backdrop-blur transition hover:border-[var(--border-hover)]"
            >
              <Eye className="h-4 w-4 text-[var(--accent-2)]" aria-hidden="true" />
              Preview Resume
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="Sohit_Kumar_Resume_ATS.pdf"
              aria-label="Download ATS resume PDF"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-pill)] px-4 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              <Download className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              PDF
            </a>

            <button
              type="button"
              onClick={copyEmail}
              aria-label={`Copy email address ${PROFILE.email}`}
              title={`Copy ${PROFILE.email}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-pill)] px-4 text-xs font-medium text-[var(--text-secondary)] font-mono-tech transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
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
        </motion.div>

        {/* Right live engineering bento card with animated border-beam */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-5"
        >
          <div className="hero-beam-wrap h-full">
            <SpotlightCard className="flex h-full flex-col justify-between gap-5 rounded-[1rem] border-0 p-5 sm:p-6">
              {/* Portrait header */}
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]">
                  {!photoError ? (
                    <Image
                      src={PROFILE.photoUrl}
                      alt={`${PROFILE.name} portrait`}
                      fill
                      sizes="64px"
                      priority
                      onError={() => setPhotoError(true)}
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="font-display flex h-full w-full items-center justify-center text-xl font-bold text-[var(--accent)]">
                      {PROFILE.monogram}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display truncate text-lg font-bold text-[var(--text-primary)]">
                    {PROFILE.name}
                  </p>
                  <p className="truncate text-xs text-[var(--text-secondary)]">
                    Software Engineer • Full-Stack &amp; AI
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <span>Punjab, IN</span>
                    </span>
                    {istTime && (
                      <span className="font-mono-tech inline-flex items-center gap-1 text-[10px] text-[var(--accent-2)]">
                        <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                        {istTime} IST
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* 2x2 verified engineering metrics */}
              <div className="grid grid-cols-2 gap-3">
                {PROFILE.heroMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
                  >
                    <p
                      className={`font-display text-xl font-bold ${METRIC_ACCENTS[metric.accent]}`}
                    >
                      {metric.value}
                    </p>
                    <p className="font-mono-tech mt-1 text-[11px] uppercase tracking-wide text-[var(--text-muted)]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tiny terminal footer */}
              <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 font-mono-tech text-xs">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <span className="text-[var(--accent)]">$</span>
                  <span>status:</span>
                  <span className="font-semibold text-[var(--emerald)]">
                    ready_to_ship
                  </span>
                </div>
                <span className="text-[10px] text-[var(--text-muted)]">v2027</span>
              </div>
            </SpotlightCard>
          </div>
        </motion.div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
