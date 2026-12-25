import { ArrowLeft, FolderGit2 } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[82vh] max-w-3xl flex-col items-center justify-center px-4 text-center sm:px-6">
      <div className="spotlight-card w-full space-y-6 rounded-3xl p-8 sm:p-12">
        <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Error 404 • Route Not Found
        </p>
        <h1 className="font-display text-4xl font-bold text-[var(--text-primary)] sm:text-6xl">
          Signal Lost<span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          The page you are looking for moved or does not exist. Jump back to the
          main portfolio or browse shipped projects directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-105"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link
            href="/#projects"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-pill)] px-5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-hover)]"
          >
            <FolderGit2 className="h-4 w-4 text-[var(--accent-2)]" aria-hidden="true" />
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
