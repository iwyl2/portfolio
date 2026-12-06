import { STACK_MATRIX } from "@/data/portfolio";

export function StackGridSection() {
  return (
    <section
      id="stack"
      tabIndex={-1}
      className="scroll-mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-14 outline-none lg:py-16"
    >
      <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
        <div className="text-center">
          <span className="font-mono-tabular text-xs tracking-[0.08em] text-[var(--accent-primary)] uppercase">
            Technical Stack
          </span>
          <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[32px]">
            Tools &amp; Technologies
          </h2>
        </div>

        {/* 2x2 Categorized Grid (Reference 2 structure, no fake % bars) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {STACK_MATRIX.map((group) => (
            <div
              key={group.domain}
              className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[var(--border-strong)]"
            >
              <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                <h3 className="text-base font-medium text-[var(--text-primary)]">
                  {group.domain}
                </h3>
                <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                  {group.subtitle}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono-tabular rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
