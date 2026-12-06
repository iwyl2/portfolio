import { LeftRail } from "@/components/LeftRail";
import { ProjectsSection } from "@/components/ProjectsSection";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  STACK_MATRIX,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="mx-auto max-w-[1040px] px-5 py-8 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[280px_minmax(0,680px)] lg:justify-between">
        <LeftRail />

        <main className="flex flex-col gap-16 lg:gap-20">
          {/* 01 / Overview */}
          <section
            id="overview"
            tabIndex={-1}
            aria-labelledby="overview-heading"
            className="scroll-mt-16 outline-none"
          >
            <h2
              id="overview-heading"
              className="font-mono-tabular text-xs font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase"
            >
              01 / Overview
            </h2>
            <p className="mt-4 text-[22px] font-medium leading-[1.35] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[26px]">
              {PROFILE.headline}
            </p>
            <p className="mt-4 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {PROFILE.overview}
            </p>
          </section>

          {/* 02 / Projects */}
          <ProjectsSection />

          {/* 03 / Experience */}
          <section
            id="experience"
            tabIndex={-1}
            aria-labelledby="experience-heading"
            className="scroll-mt-16 border-t border-[var(--border-subtle)] pt-12 outline-none"
          >
            <h2
              id="experience-heading"
              className="font-mono-tabular text-xs font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase"
            >
              03 / Experience
            </h2>
            <div className="mt-6 space-y-4">
              {EXPERIENCE.map((item) => (
                <div
                  key={`${item.role}-${item.organization}`}
                  className="grid grid-cols-1 gap-1 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 sm:grid-cols-[150px_1fr] sm:gap-4"
                >
                  <div className="font-mono-tabular text-xs text-[var(--text-muted)]">
                    {item.period}
                  </div>
                  <div>
                    <div className="text-[15px] font-medium text-[var(--text-primary)]">
                      {item.role}
                    </div>
                    <div className="mt-0.5 text-sm text-[var(--text-secondary)]">
                      {item.organization} — {item.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 04 / Technical Stack */}
          <section
            id="stack"
            tabIndex={-1}
            aria-labelledby="stack-heading"
            className="scroll-mt-16 border-t border-[var(--border-subtle)] pt-12 outline-none"
          >
            <h2
              id="stack-heading"
              className="font-mono-tabular text-xs font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase"
            >
              04 / Technical Stack
            </h2>
            <dl className="mt-6 divide-y divide-[var(--border-subtle)] rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {STACK_MATRIX.map((group) => (
                <div
                  key={group.domain}
                  className="grid grid-cols-1 gap-1.5 px-4 py-3 sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-4"
                >
                  <dt className="font-mono-tabular text-xs text-[var(--text-muted)]">
                    {group.domain}
                  </dt>
                  <dd className="font-mono-tabular text-[13px] leading-[1.6] text-[var(--text-primary)]">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 05 / Credentials */}
          <section
            id="credentials"
            tabIndex={-1}
            aria-labelledby="credentials-heading"
            className="scroll-mt-16 border-t border-[var(--border-subtle)] pt-12 outline-none"
          >
            <h2
              id="credentials-heading"
              className="font-mono-tabular text-xs font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase"
            >
              05 / Education &amp; Certifications
            </h2>

            <div className="mt-6 divide-y divide-[var(--border-subtle)] rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {EDUCATION.map((edu) => (
                <div
                  key={`${edu.qualification}-${edu.period}`}
                  className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[130px_1fr] sm:items-baseline sm:gap-4"
                >
                  <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                    {edu.period}
                  </span>
                  <div>
                    <span className="text-[14.5px] font-medium text-[var(--text-primary)]">
                      {edu.qualification}
                    </span>
                    <span className="block text-xs text-[var(--text-secondary)]">
                      {edu.institution}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <p className="font-mono-tabular mb-2.5 text-[11px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                Certifications
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert}
                    className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-[13px] text-[var(--text-secondary)]"
                  >
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-[var(--border-subtle)] pt-8 pb-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-tabular text-xs">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                >
                  {PROFILE.email}
                </a>
                <span className="text-[var(--border-strong)]" aria-hidden="true">
                  /
                </span>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                >
                  {PROFILE.phoneDisplay}
                </a>
                <span className="text-[var(--border-strong)]" aria-hidden="true">
                  /
                </span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                >
                  github.com/{PROFILE.githubHandle} ↗
                </a>
              </div>
              <p className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                Colombo, LK
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
