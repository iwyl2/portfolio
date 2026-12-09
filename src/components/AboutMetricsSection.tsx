import { ABOUT_HIGHLIGHTS, PROFILE } from "@/data/portfolio";

export function AboutMetricsSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="mx-auto max-w-[1120px] scroll-mt-20 px-5 py-14 outline-none lg:px-8 lg:py-16"
    >
      {/* Personal Intro */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <span className="font-mono-tabular text-xs tracking-[0.08em] text-[var(--accent-primary)] uppercase">
            About Me
          </span>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[34px]">
            Curious by Default,{" "}
            <span className="rounded-[4px] bg-[var(--accent-subtle)] px-2 py-0.5 text-[var(--accent-primary)]">
              Practical
            </span>{" "}
            in Code.
          </h2>
        </div>

        <p className="text-[15px] leading-[1.75] text-[var(--text-secondary)]">
          {PROFILE.aboutSummary}
        </p>
      </div>

      {/* 3-Column Personal Snapshot */}
      <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
        {ABOUT_HIGHLIGHTS.map((item) => (
          <div
            key={item.label}
            className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[var(--border-strong)]"
          >
            <span className="font-mono-tabular text-[11px] tracking-[0.08em] text-[var(--accent-primary)] uppercase">
              {item.label}
            </span>
            <h3 className="mt-2 text-[16px] font-medium text-[var(--text-primary)]">
              {item.value}
            </h3>
            <p className="mt-1.5 text-xs leading-[1.6] text-[var(--text-secondary)]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
