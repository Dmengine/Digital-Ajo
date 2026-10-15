/** Design: .bar — sunk track, green fill. */
export function ProgressBar({ value, total, label }: { value: number; total: number; label?: string }) {
  const pct = total > 0 ? Math.min(100, Math.max(0, (value / total) * 100)) : 0;
  return (
    <div
      className="h-2 overflow-hidden rounded-full bg-sunk"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      aria-label={label}
    >
      <i className="block h-full rounded-full bg-ok transition-[width] duration-300" style={{ width: `${pct}%` }} />
    </div>
  );
}
