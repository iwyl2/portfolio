import { CAPABILITIES } from "@/data/portfolio";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      tabIndex={-1}
      className="mx-auto max-w-[1120px] px-5 py-16 outline-none lg:px-8 lg:py-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-tabular text-xs tracking-[0.08em] text-[var(--accent-primary)] uppercase">
            Capabilities
          </span>
          <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[32px]">
            Engineering Focus Areas
          </h2>
        </div>
        <p className="max-w-[380px] text-sm text-[var(--text-secondary)]">
          From semantic retrieval and graph routing to bare-metal ESP32 control loops.
        </p>
      </div>

      {/* Reference 2 Numbered Rows with 2x2 Checklists */}
      <div className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.index}
            className="grid grid-cols-1 gap-6 py-7 lg:grid-cols-[240px_1fr] lg:items-start"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono-tabular text-xs text-[var(--accent-primary)]">
                {cap.index}
              </span>
              <h3 className="text-base font-medium text-[var(--text-primary)]">
                {cap.title}
              </h3>
            </div>

            <div>
              <p className="text-sm leading-[1.65] text-[var(--text-secondary)]">
                {cap.description}
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {cap.checks.map((check) => (
                  <li
                    key={check}
                    className="flex items-center gap-2 text-xs text-[var(--text-primary)]"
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
          </div>
        ))}
      </div>
    </section>
  );
}
