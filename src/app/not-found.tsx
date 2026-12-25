import { ArrowLeft, FolderGit2 } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[82vh] max-w-3xl flex-col items-center justify-center px-4 text-center sm:px-6">
      <div className="brutal-card brutal-card-lg w-full space-y-6 rounded-2xl p-8 sm:p-12">
        <span className="font-mono-tech inline-block -rotate-1 rounded-full border-2 border-[var(--border-ink)] bg-[var(--butter)] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#141210]">
          Issue 404 • Page Missing
        </span>
        <h1 className="font-editorial text-5xl leading-none text-[var(--text-primary)] sm:text-7xl">
          Signal <em className="italic text-[var(--accent)]">Lost.</em>
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          This page drifted off the archive. Head back to the main monograph or
          browse shipped projects directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="brutal-btn inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-bold text-[var(--accent-ink)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link
            href="/#projects"
            className="brutal-btn inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--bg-elevated)] px-5 text-sm font-bold text-[var(--text-primary)]"
          >
            <FolderGit2 className="h-4 w-4 text-[var(--accent-2)]" aria-hidden="true" />
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
