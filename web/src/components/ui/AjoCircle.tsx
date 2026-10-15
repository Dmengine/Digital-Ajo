import { Check } from "lucide-react";
import { avatarColor } from "./Avatar";
import { compactNaira, firstName, initials } from "./format";

export type CircleMember = { userId: string; name: string; order: number; hasReceived: boolean };

/**
 * The ajo circle: members around a ring in payout order. Collected = faded + green tick,
 * this round's collector = larger with a marigold ring, you = indigo ring, green arc = progress.
 */
export function AjoCircle({
  members,
  currentRound,
  potAmount,
  meId,
  roundActive = true,
  size = 250,
}: {
  members: CircleMember[];
  currentRound: number;
  potAmount: number;
  meId?: string | null;
  /** False before round 1 opens or after the group completes (no collector highlighted). */
  roundActive?: boolean;
  size?: number;
}) {
  const sorted = [...members].sort((a, b) => a.order - b.order);
  const n = sorted.length || 1;
  const scale = size / 250;
  const C = 125;
  const R = 100;
  const collected = sorted.filter((m) => m.hasReceived).length;
  const collector = roundActive ? sorted.find((m) => m.order === currentRound) : undefined;
  const end = (collected / n) * 2 * Math.PI;
  const x2 = C + R * Math.sin(end);
  const y2 = C - R * Math.cos(end);
  const largeArc = collected / n > 0.5 ? 1 : 0;

  const label = `${collected} of ${n} members have collected.${
    collector ? ` Round ${currentRound} of ${n}: ${collector.userId === meId ? "you collect" : `${collector.name} collects`} this round.` : ""
  }`;

  return (
    <div role="img" aria-label={label} className="relative mx-auto" style={{ width: size, height: size }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: 250, height: 250, transform: `scale(${scale})` }}>
        <svg className="absolute inset-0" width="250" height="250" viewBox="0 0 250 250" aria-hidden="true">
          <circle cx={C} cy={C} r={R} fill="none" stroke="var(--line)" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
          {collected >= n ? (
            <circle cx={C} cy={C} r={R} fill="none" stroke="var(--ok)" strokeWidth="4" />
          ) : collected > 0 ? (
            <path
              d={`M ${C} ${C - R} A ${R} ${R} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`}
              fill="none"
              stroke="var(--ok)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ) : null}
        </svg>

        {sorted.map((m, k) => {
          const a = (k / n) * 2 * Math.PI;
          const now = collector?.userId === m.userId;
          const me = m.userId === meId;
          const d = now ? 56 : 44;
          const ring = now
            ? "0 0 0 4px var(--card), 0 0 0 7px var(--gold)"
            : me
              ? "0 0 0 4px var(--card), 0 0 0 6px var(--indigo-2)"
              : "0 0 0 4px var(--card)";
          return (
            <span
              key={m.userId}
              aria-hidden="true"
              className="absolute grid place-items-center rounded-full font-bold text-white"
              style={{
                left: C + R * Math.sin(a) - d / 2,
                top: C - R * Math.cos(a) - d / 2,
                width: d,
                height: d,
                fontSize: now ? 15 : 12.5,
                background: avatarColor(m.userId),
                boxShadow: ring,
                opacity: m.hasReceived && !now ? 0.5 : 1,
              }}
            >
              {initials(m.name)}
              {m.hasReceived && !now ? (
                <span className="absolute -bottom-[3px] -right-[3px] grid size-[18px] place-items-center rounded-full bg-ok shadow-[0_0_0_2px_var(--card)]">
                  <Check className="size-[11px] text-white" strokeWidth={3.5} />
                </span>
              ) : null}
            </span>
          );
        })}

        <div className="absolute inset-[62px] grid place-items-center rounded-full bg-sunk text-center">
          <div>
            <div className="xs text-ink-2">{roundActive ? `Round ${currentRound} of ${n}` : `${n} rounds`}</div>
            <div className="amt amt-m my-1">
              <span className="k">₦</span>
              {compactNaira(potAmount)}
            </div>
            {collector ? <div className="xs text-ink-2">to {collector.userId === meId ? "you" : firstName(collector.name)}</div> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AjoCircleLegend() {
  const item = (color: string, text: string) => (
    <span>
      <i className="mr-1.5 inline-block size-2.5 rounded-full align-[-1px]" style={{ background: color }} />
      {text}
    </span>
  );
  return (
    <div className="flex flex-wrap justify-center gap-4 text-xs text-ink-2">
      {item("var(--ok)", "Collected")}
      {item("var(--gold)", "This round")}
      {item("var(--indigo-2)", "You")}
    </div>
  );
}
