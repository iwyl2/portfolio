"use client";

import { useEffect, useRef, useState } from "react";
import Lightfall from "@/components/Lightfall";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scrolledPastStart, setScrolledPastStart] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolledPastStart(y > 40);

      if (prefersReducedMotion || !contentRef.current || !sectionRef.current) return;

      const heroHeight = sectionRef.current.offsetHeight || window.innerHeight;
      const progress = Math.min(1, Math.max(0, y / (heroHeight * 0.72)));
      const translateY = Math.round(y * 0.18 * 10) / 10;
      const opacity = Math.max(0, 1 - progress * 1.15);

      contentRef.current.style.transform = `translate3d(0, ${translateY}px, 0)`;
      contentRef.current.style.opacity = String(opacity);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden"
    >
      {/* Interactive Lightfall WebGL Background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Lightfall
          colors={["#DDA16F", "#F2F2F0"]}
          backgroundColor="#DDA16F"
          speed={0.35}
          streakCount={4}
          streakWidth={1.0}
          streakLength={1.25}
          density={0.75}
          twinkle={0.3}
          backgroundGlow={0.12}
          headGlow={0.7}
          bloom={0.38}
          opacity={0.85}
          fade={0.18}
          mouseInteraction
          holdToWarp
          intro
        />
        {/* Responsive dark scrim: gentle tint on mobile, left-weighted on desktop */}
        <div className="absolute inset-0 bg-[var(--bg-canvas)]/30 md:bg-transparent md:bg-gradient-to-r md:from-[var(--bg-canvas)]/75 md:via-[var(--bg-canvas)]/40 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-canvas)] to-transparent" />
      </div>

      {/* Foreground Content with Scroll Parallax & Staggered Masked Reveal */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-[1120px] px-5 py-16 will-change-transform lg:px-8 lg:py-20"
      >
        <div className="max-w-[680px]">
          <div className="overflow-hidden">
            <div
              className="hero-reveal flex items-center gap-3"
              style={{ animationDelay: "60ms" }}
            >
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
          </div>

          <h1 className="mt-6 text-[36px] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[50px]">
            <span className="block overflow-hidden">
              <span
                className="hero-reveal block"
                style={{ animationDelay: "140ms" }}
              >
                {PROFILE.heroHeadlineLine1}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="hero-reveal block text-[var(--text-secondary)]"
                style={{ animationDelay: "220ms" }}
              >
                {PROFILE.heroHeadlineLine2}
              </span>
            </span>
          </h1>

          <div className="mt-5 overflow-hidden">
            <p
              className="hero-reveal max-w-[560px] text-[16px] leading-[1.7] text-[var(--text-secondary)]"
              style={{ animationDelay: "300ms" }}
            >
              {PROFILE.heroSubtitle}
            </p>
          </div>

          <div className="mt-8 overflow-hidden">
            <div
              className="hero-reveal flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "380ms" }}
            >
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
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className={`font-mono-tabular absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase transition-opacity duration-300 hover:text-[var(--accent-primary)] ${
          scrolledPastStart ? "pointer-events-none opacity-0" : "opacity-80"
        }`}
      >
        Scroll ↓
      </a>
    </section>
  );
}
