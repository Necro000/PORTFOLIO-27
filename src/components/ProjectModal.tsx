"use client";

import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { FlagshipProject } from "@/data/portfolio";

interface ProjectModalProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
  }, [project?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Fallback light-dismiss for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if ("closedBy" in HTMLDialogElement.prototype) return;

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
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleCloseEvent = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={handleCloseEvent}
      className="portfolio-dialog w-[min(94vw,56rem)]"
    >
      {project && (
        <div className="flex flex-col">
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-elevated)]/95 px-5 py-4 backdrop-blur sm:px-7">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--surface-pill)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                  {project.category}
                </span>
                <span className="font-mono-tech rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                  {project.badge}
                </span>
              </div>
              <h1
                id={titleId}
                className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
              >
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close architecture modal"
              autoFocus
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-pill)] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="space-y-6 px-5 py-6 sm:px-7">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.summary}
            </p>

            {/* Optional Showcase Video Player */}
            {project.videoUrl && !videoError && (
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2 text-xs text-[var(--text-secondary)] font-mono-tech">
                  <span>16:9 Showcase Reel — Built via URL → Video Engine</span>
                  <span className="text-[var(--emerald)]">preload: metadata</span>
                </div>
                <video
                  controls
                  preload="metadata"
                  playsInline
                  onError={() => setVideoError(true)}
                  className="aspect-video w-full bg-black"
                >
                  <source src={project.videoUrl} type="video/mp4" />
                  Your browser does not support embedded video playback.
                </video>
              </div>
            )}

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3"
                >
                  <p className="font-mono-tech text-sm font-bold text-[var(--accent)]">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wide text-[var(--text-muted)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* System Architecture Flow Diagram */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
              <div className="mb-4 flex items-center gap-2">
                <Layers className="h-4 w-4 text-[var(--accent-2)]" aria-hidden="true" />
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  System Architecture Flow
                </h2>
              </div>

              <div className="flex flex-col gap-2.5 lg:flex-row lg:items-stretch lg:gap-1.5">
                {project.architectureSteps.map((node, index) => (
                  <div
                    key={node.step}
                    className="flex flex-1 flex-col items-stretch gap-2 lg:flex-row lg:items-center lg:gap-1.5"
                  >
                    <div className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3">
                      <span className="font-mono-tech text-[10px] font-bold text-[var(--accent)]">
                        {node.step}
                      </span>
                      <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                        {node.label}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                        {node.detail}
                      </p>
                    </div>
                    {index < project.architectureSteps.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 shrink-0 text-[var(--accent-2)] lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Highlights */}
            <div className="space-y-3">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Verified Engineering Highlights
              </h2>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack Tags */}
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-lg border border-[var(--border)] bg-[var(--surface-pill)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Footer Action Links */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-105"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-pill)] px-4 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-hover)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View Source
                </a>
              )}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="ml-auto inline-flex h-10 items-center rounded-xl border border-[var(--border)] px-4 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
