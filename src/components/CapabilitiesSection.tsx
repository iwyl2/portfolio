import { CAPABILITIES } from "@/data/portfolio";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      tabIndex={-1}
      className="mx-auto max-w-[1120px] scroll-mt-20 border-t border-[var(--border-subtle)] px-5 py-14 outline-none lg:px-8 lg:py-16"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-tabular text-xs tracking-[0.08em] text-[var(--accent-primary)] uppercase">
            Capabilities
          </span>
          <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[32px]">
            Engineering Focus Areas
          </h2>
        </div>
        <p className="max-w-[360px] text-sm text-[var(--text-secondary)]">
          From semantic retrieval and graph routing to bare-metal ESP32 control loops.
        </p>
      </div>

      {/* Compact 2x2 Capability Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.index}
            className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[var(--border-strong)]"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono-tabular text-xs text-[var(--accent-primary)]">
                {cap.index}
              </span>
              <h3 className="text-base font-medium text-[var(--text-primary)]">
                {cap.title}
              </h3>
            </div>
            <p className="mt-2 text-xs leading-[1.6] text-[var(--text-secondary)]">
              {cap.description}
            </p>
            <ul className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-[var(--border-subtle)] pt-3">
              {cap.checks.map((check) => (
                <li
                  key={check}
                  className="flex items-center gap-1.5 text-xs text-[var(--text-primary)]"
                >
                  <span
                    className="font-mono-tabular text-[var(--accent-primary)]"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
