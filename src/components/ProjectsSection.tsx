"use client";

import { useState } from "react";
import {
  FLAGSHIP_PROJECTS,
  PROJECT_FILTERS,
  SELECTED_PROJECTS,
  type ProjectCategory,
} from "@/data/portfolio";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filteredFlagships = FLAGSHIP_PROJECTS.filter(
    (p) => activeFilter === "all" || p.categories.includes(activeFilter)
  );

  const filteredSelected = SELECTED_PROJECTS.filter(
    (p) => activeFilter === "all" || p.categories.includes(activeFilter)
  );

  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
      className="scroll-mt-16 border-t border-[var(--border-subtle)] pt-12 outline-none"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2
          id="projects-heading"
          className="font-mono-tabular text-xs font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase"
        >
          02 / Projects
        </h2>

        {/* Filter Bar */}
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`font-mono-tabular shrink-0 cursor-pointer rounded-[4px] border px-2.5 py-1 text-[11px] transition-colors duration-150 ${
                  isSelected
                    ? "border-[var(--accent-primary)]/50 bg-[var(--accent-subtle)] text-[var(--accent-primary)]"
                    : "border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Tier 1: Flagship Case Studies */}
      {filteredFlagships.length > 0 && (
        <div className="mt-6 flex flex-col gap-5">
          {filteredFlagships.map((project) => (
            <article
              key={project.id}
              className="rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[var(--border-strong)]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono-tabular text-[11px] text-[var(--accent-primary)]">
                    {project.yearOrContext}
                  </span>
                  <h3 className="mt-0.5 text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
                    {project.title}{" "}
                    <span className="font-normal text-[var(--text-secondary)]">
                      — {project.subtitle}
                    </span>
                  </h3>
                </div>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tabular shrink-0 text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                >
                  {project.repoLabel} ↗
                </a>
              </div>

              <p className="mt-3 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                {project.summary}
              </p>

              {/* Monospace Key-Value Metrics Strip */}
              <dl className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-[var(--border-subtle)] bg-[var(--border-subtle)] sm:grid-cols-2">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-[var(--bg-canvas)] px-3 py-2"
                  >
                    <dt className="font-mono-tabular text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                      {metric.label}
                    </dt>
                    <dd className="font-mono-tabular mt-0.5 text-xs text-[var(--text-primary)]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Native Expandable Architecture Notes */}
              <details className="spec-details mt-4 border-t border-[var(--border-subtle)] pt-3">
                <summary className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]">
                  <svg
                    className="chevron-icon h-3 w-3 shrink-0"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 2.5L8 6L4.5 9.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="square"
                    />
                  </svg>
                  <span>Architecture Notes ({project.architectureNotes.length})</span>
                </summary>
                <ul className="mt-3 space-y-2 pl-5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)] list-disc marker:text-[var(--accent-primary)]">
                  {project.architectureNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>
      )}

      {/* Tier 2: Selected Engineering Works */}
      {filteredSelected.length > 0 && (
        <div className="mt-8">
          <p className="font-mono-tabular mb-3 text-[11px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
            Selected Engineering Works
          </p>
          <div className="divide-y divide-[var(--border-subtle)] rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {filteredSelected.map((project) => (
              <details key={project.id} className="spec-details group">
                <summary className="flex flex-col gap-1.5 px-4 py-3.5 transition-colors duration-150 hover:bg-[var(--bg-surface-hover)] sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2.5">
                    <svg
                      className="chevron-icon h-3 w-3 shrink-0 text-[var(--text-muted)] group-open:text-[var(--accent-primary)]"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4.5 2.5L8 6L4.5 9.5"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="square"
                      />
                    </svg>
                    <span className="text-[15px] font-medium text-[var(--text-primary)]">
                      {project.title}
                    </span>
                    <span className="hidden text-xs text-[var(--text-secondary)] sm:inline">
                      — {project.tagline}
                    </span>
                  </div>
                  <div className="font-mono-tabular pl-5 text-[11px] text-[var(--text-muted)] sm:pl-0 sm:text-right">
                    {project.stack.slice(0, 3).join(" · ")}
                  </div>
                </summary>
                <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-4 py-3.5 pl-9">
                  <p className="mb-2 text-xs text-[var(--text-secondary)] sm:hidden">
                    {project.tagline}
                  </p>
                  <ul className="space-y-1.5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)] list-disc pl-4 marker:text-[var(--text-muted)]">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tabular rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-tabular text-xs text-[var(--accent-primary)] hover:underline"
                    >
                      {project.repoLabel} ↗
                    </a>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
