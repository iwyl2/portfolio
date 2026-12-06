import { PROFILE, PROOF_STATS } from "@/data/portfolio";

export function AboutMetricsSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="mx-auto max-w-[1120px] scroll-mt-20 px-5 py-14 outline-none lg:px-8 lg:py-16"
    >
      {/* Top 2-column About Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <span className="font-mono-tabular text-xs tracking-[0.08em] text-[var(--accent-primary)] uppercase">
            About Me
          </span>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[34px]">
            Engineering Systems That Hold Up Under{" "}
            <span className="rounded-[4px] bg-[var(--accent-subtle)] px-2 py-0.5 text-[var(--accent-primary)]">
              Measurement
            </span>
          </h2>
        </div>

        <p className="text-[15px] leading-[1.7] text-[var(--text-secondary)]">
          {PROFILE.aboutSummary}
        </p>
      </div>

      {/* 3-Column Proof Metrics Cards */}
      <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
        {PROOF_STATS.map((stat) => (
          <div
            key={stat.label}
            className={`relative overflow-hidden rounded-[8px] border p-5 transition-colors duration-150 ${
              stat.accent
                ? "border-[var(--accent-primary)]/40 bg-[var(--accent-subtle)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
            }`}
          >
            <div className="flex items-baseline gap-2">
              <span
                className={`font-mono-tabular text-[36px] font-semibold leading-none tracking-[-0.03em] ${
                  stat.accent
                    ? "text-[var(--accent-primary)]"
                    : "text-[var(--text-primary)]"
                }`}
              >
                {stat.value}
              </span>
              {stat.unit && (
                <span className="font-mono-tabular text-xs text-[var(--text-secondary)]">
                  {stat.unit}
                </span>
              )}
            </div>
            <h3 className="mt-3 text-sm font-medium text-[var(--text-primary)]">
              {stat.label}
            </h3>
            <p className="mt-1 text-xs leading-[1.55] text-[var(--text-secondary)]">
              {stat.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
