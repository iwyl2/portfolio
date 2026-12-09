"use client";

import { useState } from "react";
import Lightfall from "@/components/Lightfall";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden">
      {/* Interactive Lightfall WebGL Background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Lightfall
          colors={["#DDA16F", "#F2F2F0"]}
          backgroundColor="#DDA16F"
          speed={0.28}
          streakCount={3}
          streakWidth={0.85}
          twinkle={0.25}
          backgroundGlow={0.08}
          headGlow={0.4}
          bloom={0.25}
          opacity={0.55}
          fade={0.35}
          mouseInteraction
          holdToWarp
          intro
        />
        {/* Left-weighted dark scrim for crisp text contrast + bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-canvas)]/85 via-[var(--bg-canvas)]/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-canvas)] to-transparent" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1120px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="max-w-[680px]">
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-[2px] w-10 bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span className="font-mono-tabular inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]"
                aria-hidden="true"
              />
              {PROFILE.status}
            </span>
          </div>

          <h1 className="mt-6 text-[36px] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[50px]">
            {PROFILE.heroHeadlineLine1}
            <br />
            <span className="text-[var(--text-secondary)]">
              {PROFILE.heroHeadlineLine2}
            </span>
          </h1>

          <p className="mt-5 max-w-[560px] text-[16px] leading-[1.7] text-[var(--text-secondary)]">
            {PROFILE.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="rounded-[6px] bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)]"
            >
              Get in touch
            </a>
            <a
              href="/cv_poorna.pdf"
              target="_blank"
              rel="noreferrer"
              className="font-mono-tabular rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-4 py-2.5 text-xs text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              Download CV (PDF) ↗
            </a>
          </div>

          {/* Bottom Connect Strip */}
          <div className="mt-12 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <span className="text-[var(--text-secondary)]">Let&apos;s connect!</span>
              <span className="h-px w-6 bg-[var(--border-strong)]" aria-hidden="true" />
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tabular text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                GitHub ↗
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono-tabular cursor-pointer text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                {copied ? (
                  <span className="text-[var(--accent-primary)]">Email Copied ✓</span>
                ) : (
                  "Email (Copy)"
                )}
              </button>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tabular text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                WhatsApp ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
