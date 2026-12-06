import { TICKER_ITEMS } from "@/data/portfolio";

export function SpecTicker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-label="Engineering highlights"
      className="ticker-wrapper overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3"
    >
      <div className="ticker-track">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="font-mono-tabular flex shrink-0 items-center gap-6 px-4 text-xs text-[var(--text-secondary)]"
          >
            <span className="text-[var(--accent-primary)]" aria-hidden="true">
              ✦
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
