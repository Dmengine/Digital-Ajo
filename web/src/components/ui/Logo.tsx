/** ContriPay mark: indigo rounded square, dashed white circle, marigold dot. */
export function LogoMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={`flex-none ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="10" fill="#1E2A6E" />
      <circle cx="16" cy="16" r="8.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeDasharray="4.2 2.4" strokeLinecap="round" />
      <circle cx="16" cy="7.5" r="3.2" fill="#F2B33D" />
    </svg>
  );
}

export function Logo({ size = 32, className = "", light = false }: { size?: number; className?: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-display text-[19px] font-bold tracking-[-0.3px] ${light ? "text-white" : "text-ink"} ${className}`}
    >
      <LogoMark size={size} />
      ContriPay
    </span>
  );
}
