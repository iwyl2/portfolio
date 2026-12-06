"use client";

import { useState } from "react";
import {
  FLAGSHIP_PROJECTS,
  PROJECT_FILTERS,
  SELECTED_PROJECTS,
  type ProjectCategory,
} from "@/data/portfolio";

function Chevron({ open, accent = false }: { open: boolean; accent?: boolean }) {
  return (
    <svg
      className={`h-3 w-3 shrink-0 transition-transform duration-200 ease-out ${
        open ? "rotate-90" : "rotate-0"
      } ${accent && open ? "text-[var(--accent-primary)]" : ""}`}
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
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
      className="mx-auto max-w-[1120px] scroll-mt-20 border-t border-[var(--border-subtle)] px-5 py-14 outline-none lg:px-8 lg:py-16"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono-tabular text-xs tracking-[0.08em] text-[var(--accent-primary)] uppercase">
            Selected Work
          </span>
          <h2
            id="projects-heading"
            className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[32px]"
          >
            Engineering Projects
          </h2>
        </div>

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
                className={`font-mono-tabular shrink-0 cursor-pointer rounded-[6px] border px-3 py-1.5 text-xs transition-colors duration-150 ${
                  isSelected
                    ? "border-[var(--accent-primary)]/50 bg-[var(--accent-subtle)] text-[var(--accent-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Tier 1: Flagship Case Studies (2-column grid on desktop) */}
      {filteredFlagships.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredFlagships.map((project) => {
            const notesKey = `flagship-${project.id}`;
            const isOpen = Boolean(openIds[notesKey]);
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-[11px] text-[var(--accent-primary)]">
                      {project.yearOrContext}
                    </span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-tabular shrink-0 text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                    >
                      {project.repoLabel} ↗
                    </a>
                  </div>

                  <h3 className="mt-2 text-[20px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">{project.subtitle}</p>

                  <p className="mt-3 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  {/* Monospace Key-Value Metrics Strip */}
                  <dl className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[var(--border-subtle)] bg-[var(--border-subtle)] sm:grid-cols-2">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-[var(--bg-canvas)] px-3 py-2.5"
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
                </div>

                {/* Smooth Expand/Collapse Architecture Notes */}
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${notesKey}-panel`}
                    onClick={() => toggleItem(notesKey)}
                    className="inline-flex cursor-pointer items-center gap-2 font-mono-tabular text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                  >
                    <Chevron open={isOpen} accent />
                    <span>Architecture Notes ({project.architectureNotes.length})</span>
                  </button>

                  <div
                    id={`${notesKey}-panel`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-[13px] leading-[1.6] text-[var(--text-secondary)] marker:text-[var(--accent-primary)]">
                        {project.architectureNotes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Tier 2: Selected Engineering Works */}
      {filteredSelected.length > 0 && (
        <div className="mt-8">
          <p className="font-mono-tabular mb-3 text-[11px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
            {filteredFlagships.length > 0 ? "More Engineering Works" : "Engineering Works"}
          </p>
          <div className="divide-y divide-[var(--border-subtle)] rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {filteredSelected.map((project) => {
              const isOpen = Boolean(openIds[project.id]);
              return (
                <div key={project.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${project.id}-panel`}
                    onClick={() => toggleItem(project.id)}
                    className="flex w-full cursor-pointer flex-col gap-1.5 px-5 py-4 text-left transition-colors duration-150 hover:bg-[var(--bg-surface-hover)] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[var(--text-muted)]">
                        <Chevron open={isOpen} accent />
                      </span>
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
                  </button>

                  <div
                    id={`${project.id}-panel`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-5 py-4 pl-10">
                        <p className="mb-2 text-xs text-[var(--text-secondary)] sm:hidden">
                          {project.tagline}
                        </p>
                        <ul className="list-disc space-y-1.5 pl-4 text-[13.5px] leading-[1.6] text-[var(--text-secondary)] marker:text-[var(--text-muted)]">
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
                            tabIndex={isOpen ? 0 : -1}
                            className="font-mono-tabular text-xs text-[var(--accent-primary)] hover:underline"
                          >
                            {project.repoLabel} ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
