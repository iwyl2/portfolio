"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      tabIndex={-1}
      className="scroll-mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] pt-14 pb-10 outline-none"
    >
      <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
        {/* Oversized Statement Email (Reference 2 pattern) */}
        <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center sm:p-10">
          <span className="font-mono-tabular text-xs tracking-[0.08em] text-[var(--accent-primary)] uppercase">
            Open to Engineering &amp; AI Roles
          </span>
          <h2 className="mt-2 text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
            Have a system to build or a problem worth solving?
          </h2>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCopy}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-3 transition-colors duration-150 hover:border-[var(--accent-primary)]"
            >
              <span className="font-mono-tabular break-all text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] sm:text-lg">
                {PROFILE.email}
              </span>
              <span className="font-mono-tabular shrink-0 rounded-[4px] bg-[var(--accent-subtle)] px-2 py-0.5 text-[11px] text-[var(--accent-primary)]">
                {copied ? "Copied ✓" : "Copy"}
              </span>
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono-tabular rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              Open Mail ↗
            </a>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              {PROFILE.name}
              <span className="text-[var(--accent-primary)]">.</span>
            </span>
            <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
              {PROFILE.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono-tabular text-xs">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
            >
              github.com/{PROFILE.githubHandle} ↗
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
            >
              {PROFILE.phoneDisplay} ↗
            </a>
            <a
              href="/cv_poorna.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent-primary)] hover:underline"
            >
              CV (PDF) ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
