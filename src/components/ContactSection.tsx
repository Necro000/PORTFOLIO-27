"use client";

import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "info" | "error";
    text: string;
  } | null>(null);

  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setWebsite("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      // 1. Try server-side multi-channel route (Resend + Telegram + ntfy)
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      const apiData = (await apiRes.json()) as {
        ok?: boolean;
        mode?: "delivered" | "mailto_fallback";
        channels?: string[];
        error?: string;
      };

      if (apiRes.ok && apiData.mode === "delivered") {
        const channelList = (apiData.channels || []).join(" + ");
        setFeedback({
          type: "success",
          text: channelList
            ? `Message delivered via ${channelList}! Sohit will reply shortly.`
            : "Message delivered! Sohit will reply shortly.",
        });
        resetForm();
        return;
      }

      if (!apiRes.ok && apiData.error) {
        setFeedback({ type: "error", text: apiData.error });
        return;
      }

      // 2. Fallback: Web3Forms (client key)
      if (web3FormsKey) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name,
            email,
            message,
            subject: `Portfolio Inquiry from ${name}`,
          }),
        });
        const data = (await res.json()) as { success?: boolean };
        if (res.ok && data.success) {
          setFeedback({
            type: "success",
            text: "Message sent! Sohit will receive an instant email alert.",
          });
          resetForm();
          return;
        }
      }

      // 3. Fallback: Formspree
      if (formspreeId) {
        const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        });
        if (res.ok) {
          setFeedback({
            type: "success",
            text: "Message sent! Sohit will reply shortly.",
          });
          resetForm();
          return;
        }
      }

      // 4. Default zero-config mailto fallback
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${name.trim() || "Recruiter"}`
      );
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setFeedback({
        type: "info",
        text: `Opening your email client to send a draft to ${PROFILE.email}.`,
      });
    } catch {
      setFeedback({
        type: "error",
        text: `Could not send right now. Please email ${PROFILE.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 sm:pt-20"
    >
      <SpotlightCard className="p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left CTA & socials */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                05 / Contact
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl"
              >
                Let&apos;s Build Together
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Available immediately for Full-Stack Developer, Software Engineer,
                and Agentic AI roles across Remote, Hybrid, or Relocation teams.
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={copyEmail}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-3 text-left transition hover:border-[var(--border-hover)]"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5 text-sm font-medium text-[var(--text-primary)]">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="font-mono-tech truncate text-xs sm:text-sm">
                    {PROFILE.email}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono-tech text-[11px] font-semibold text-[var(--emerald)]">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                      <span className="text-[var(--text-muted)]">Copy</span>
                    </>
                  )}
                </span>
              </button>

              <div className="flex flex-wrap gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-pill)] px-4 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-hover)]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent-2)]" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-pill)] px-4 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-hover)]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download="Sohit_Kumar_Resume_ATS.pdf"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-pill)] px-4 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-hover)]"
                >
                  <Download className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Resume PDF
                </a>
              </div>
            </div>
          </div>

          {/* Right accessible contact form */}
          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            {/* Hidden honeypot input for spam bots */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Hiring Manager / Founder"
                  className="h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, team, or project..."
                className="w-full resize-y rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            {feedback && (
              <p
                role="status"
                className={`rounded-xl border px-3.5 py-2 text-xs font-medium ${
                  feedback.type === "error"
                    ? "border-red-500/35 bg-red-500/10 text-red-400"
                    : "border-[var(--border)] bg-[var(--emerald-soft)] text-[var(--emerald)]"
                }`}
              >
                {feedback.text}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-105 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? "Sending..." : "Send Message"}
              </button>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                API-ready • Email + Instant Push Alerts
              </span>
            </div>
          </form>
        </div>
      </SpotlightCard>

      <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
        <p>
          © 2026–2027{" "}
          <span className="font-medium text-[var(--text-secondary)]">
            {PROFILE.name}
          </span>
          . All rights reserved.
        </p>
        <p className="font-mono-tech">
          Next.js • TypeScript • Tailwind CSS v4 • Motion
        </p>
      </footer>
    </section>
  );
}
