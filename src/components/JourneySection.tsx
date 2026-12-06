"use client";

import { useState } from "react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "@/data/portfolio";

type JourneyTab = "experience" | "education" | "certifications";

const TABS: { id: JourneyTab; label: string }[] = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
];

export function JourneySection() {
  const [activeTab, setActiveTab] = useState<JourneyTab>("experience");

  const featuredEducation = EDUCATION.slice(0, 3);

  return (
    <section
      id="journey"
      tabIndex={-1}
      className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-14 outline-none lg:py-16"
    >
      <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
        <div className="text-center">
          <span className="font-mono-tabular text-xs tracking-[0.08em] text-[var(--accent-primary)] uppercase">
            Background
          </span>
          <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[32px]">
            My Journey
          </h2>
          <p className="mx-auto mt-2 max-w-[520px] text-sm text-[var(--text-secondary)]">
            Academic progression in Applied AI and Software Engineering alongside teaching at NIBM.
          </p>
        </div>

        {/* 3-Card Academic Highlights Row (Reference 2 pattern) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {featuredEducation.map((edu) => (
            <div
              key={edu.qualification}
              className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[var(--border-strong)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tabular text-[11px] text-[var(--accent-primary)]">
                  {edu.period}
                </span>
                {edu.badge && (
                  <span className="font-mono-tabular rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
                    {edu.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-[15px] font-medium leading-[1.4] text-[var(--text-primary)]">
                {edu.qualification}
              </h3>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                {edu.institution}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Tabbed Panel */}
        <div className="mt-8 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div
            role="tablist"
            aria-label="Journey details"
            className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`journey-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="journey-tabpanel"
                  onClick={() => setActiveTab(tab.id)}
                  className={`font-mono-tabular cursor-pointer rounded-[6px] border px-3.5 py-1.5 text-xs transition-colors duration-150 ${
                    selected
                      ? "border-[var(--accent-primary)]/50 bg-[var(--accent-subtle)] text-[var(--accent-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id="journey-tabpanel"
            role="tabpanel"
            aria-labelledby={`journey-tab-${activeTab}`}
            className="mt-5"
          >
            {activeTab === "experience" && (
              <div className="space-y-4">
                {EXPERIENCE.map((exp) => (
                  <div
                    key={`${exp.role}-${exp.organization}`}
                    className="grid grid-cols-1 gap-4 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:grid-cols-[1fr_200px]"
                  >
                    <div>
                      <h3 className="text-base font-medium text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm text-[var(--accent-primary)]">
                        {exp.organization}
                      </p>
                      <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-[1.6] text-[var(--text-secondary)]">
                        {exp.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col justify-between border-t border-[var(--border-subtle)] pt-3 font-mono-tabular text-xs sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                      <div>
                        <span className="text-[10px] text-[var(--text-muted)] uppercase">
                          Period
                        </span>
                        <div className="mt-0.5 text-[var(--text-primary)]">
                          {exp.period}
                        </div>
                      </div>
                      <div className="mt-3">
                        <span className="text-[10px] text-[var(--text-muted)] uppercase">
                          Location
                        </span>
                        <div className="mt-0.5 text-[var(--text-secondary)]">
                          {exp.location}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "education" && (
              <div className="divide-y divide-[var(--border-subtle)] rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                {EDUCATION.map((edu) => (
                  <div
                    key={`${edu.qualification}-${edu.period}`}
                    className="grid grid-cols-1 gap-1 px-4 py-3.5 sm:grid-cols-[150px_1fr] sm:items-baseline sm:gap-4"
                  >
                    <span className="font-mono-tabular text-xs text-[var(--accent-primary)]">
                      {edu.period}
                    </span>
                    <div>
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {edu.qualification}
                      </span>
                      <span className="block text-xs text-[var(--text-secondary)]">
                        {edu.institution}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "certifications" && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start justify-between gap-3 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                  >
                    <div>
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        {cert.title}
                      </div>
                      <div className="mt-1 font-mono-tabular text-xs text-[var(--text-muted)]">
                        {cert.issuer}
                      </div>
                    </div>
                    <span
                      className={`font-mono-tabular shrink-0 rounded-[4px] border px-2 py-0.5 text-[10px] ${
                        cert.status === "Reading"
                          ? "border-[var(--accent-primary)]/40 bg-[var(--accent-subtle)] text-[var(--accent-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
