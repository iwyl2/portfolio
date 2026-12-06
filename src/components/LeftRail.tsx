"use client";

import { useEffect, useState } from "react";
import { NAV_SECTIONS, PROFILE } from "@/data/portfolio";

function useColomboTime() {
  const [time, setTime] = useState<string>("--:--");

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Colombo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setTime(formatted);
      } catch {
        setTime("UTC+5:30");
      }
    };

    format();
    const id = setInterval(format, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function LeftRail() {
  const colomboTime = useColomboTime();
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(NAV_SECTIONS[0].id);

  useEffect(() => {
    const supportsNativeScrollSpy =
      typeof CSS !== "undefined" &&
      CSS.supports("scroll-target-group", "auto");

    if (supportsNativeScrollSpy) {
      const syncAriaCurrent = () => {
        const currentLink = document.querySelector(".rail-nav a:target-current");
        const href = currentLink?.getAttribute("href");
        if (href && href.startsWith("#")) {
          setActiveId(href.slice(1));
        }
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
      return () => document.removeEventListener("scrollend", syncAriaCurrent);
    }

    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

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
    <>
      {/* Mobile Top Bar (< 1024px) */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 lg:hidden">
        <div className="mx-auto flex h-12 max-w-[680px] items-center justify-between px-5">
          <a
            href="#overview"
            className="text-sm font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
          >
            {PROFILE.name}
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="font-mono-tabular rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {mobileMenuOpen ? "Close" : "Index / Contact"}
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4"
          >
            <p className="text-xs text-[var(--text-secondary)]">{PROFILE.role}</p>
            <p className="mt-1 flex items-center gap-2 font-mono-tabular text-[11px] text-[var(--text-muted)]">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--status-live)]"
                aria-hidden="true"
              />
              {PROFILE.status}
            </p>
            <nav aria-label="Section navigation" className="mt-4 grid grid-cols-2 gap-2">
              {NAV_SECTIONS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono-tabular flex items-center gap-2 rounded-[4px] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <span className="text-[var(--text-muted)]">{item.index}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tabular text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                GitHub ↗
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono-tabular text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                {copied ? "Email Copied ✓" : "Copy Email"}
              </button>
              <a
                href="/cv_poorna.pdf"
                target="_blank"
                rel="noreferrer"
                className="font-mono-tabular text-[var(--accent-primary)] hover:underline"
              >
                CV (PDF) ↗
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Desktop Sticky Left Rail (>= 1024px) */}
      <aside className="hidden lg:block">
        <div className="sticky top-16 flex flex-col justify-between">
          <div>
            <h1 className="text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--text-primary)]">
              {PROFILE.name}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {PROFILE.role}
            </p>
            <p className="font-mono-tabular mt-1 text-xs text-[var(--text-muted)]">
              {PROFILE.location} · {colomboTime} LK
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-live)]"
                aria-hidden="true"
              />
              <span className="font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                {PROFILE.status}
              </span>
            </div>

            {/* Section Index Navigation */}
            <nav
              aria-label="Section navigation"
              className="rail-nav mt-10 flex flex-col gap-1.5"
            >
              {NAV_SECTIONS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : "false"}
                    className={`group flex items-center gap-3 py-1 font-mono-tabular text-xs ${
                      isActive ? "target-current" : ""
                    }`}
                  >
                    <span
                      className={`nav-marker h-px w-4 bg-[var(--border-strong)] transition-all duration-150 group-hover:w-6 group-hover:bg-[var(--text-secondary)] ${
                        isActive ? "w-6 bg-[var(--accent-primary)]" : ""
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-[var(--text-muted)]">{item.index}</span>
                    <span className="tracking-[0.04em] uppercase">{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Direct Links */}
          <div className="mt-10 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-tabular text-xs">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                GitHub ↗
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                {copied ? (
                  <span className="text-[var(--accent-primary)]">Copied ✓</span>
                ) : (
                  "Email (Copy)"
                )}
              </button>
            </div>
            <div className="mt-2.5">
              <a
                href="/cv_poorna.pdf"
                target="_blank"
                rel="noreferrer"
                className="font-mono-tabular inline-flex items-center gap-1 text-xs text-[var(--accent-primary)] transition-opacity duration-150 hover:opacity-80"
              >
                Download CV (PDF) ↗
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
