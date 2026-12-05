const R = 26;
const CIRC = 2 * Math.PI * R;

/** Score ring (design: profile / dashboard). `track` is the unfilled colour token. */
export function ReliabilityRing({ score, size = 68, track = "var(--sunk)" }: { score: number; size?: number; track?: string }) {
  const s = Math.max(0, Math.min(100, Math.round(score)));
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`Reliability score ${s} out of 100`} className="flex-none">
      <circle cx="32" cy="32" r={R} fill="none" stroke={track} strokeWidth="7" />
      <circle
        cx="32"
        cy="32"
        r={R}
        fill="none"
        stroke="var(--ok)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${(s / 100) * CIRC} ${CIRC}`}
        transform="rotate(-90 32 32)"
      />
      <text x="32" y="38" textAnchor="middle" fill="var(--ink)" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="18">
        {s}
      </text>
    </svg>
  );
}
