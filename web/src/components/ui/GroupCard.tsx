import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { AvatarStack } from "./Avatar";
import { ProgressBar } from "./ProgressBar";
import { StatusPill } from "./StatusPill";
import { formatNaira } from "./format";

const FREQ: Record<string, string> = { daily: "daily", weekly: "weekly", monthly: "monthly" };

/** Group summary card (design: .card.gc) with progress bar and stacked avatars. */
export function GroupCard({
  to,
  name,
  contributionAmount,
  frequency,
  memberCount,
  isAdmin,
  people,
  round,
  paid,
  badge,
  footer,
}: {
  to: string;
  name: string;
  contributionAmount: number;
  frequency: string;
  memberCount: number;
  isAdmin?: boolean;
  people?: Array<{ id: string; name?: string | null }>;
  round?: { number: number; total: number } | null;
  paid?: { confirmed: number; total: number } | null;
  /** Overrides the right-hand badge (e.g. an "All paid" pill). */
  badge?: ReactNode;
  footer?: ReactNode;
}) {
  const right = badge ?? (isAdmin ? <StatusPill kind="admin" /> : people?.length ? <AvatarStack people={people} /> : null);
  return (
    <Link
      to={to}
      className="flex flex-col gap-4 rounded-[20px] bg-card p-5 text-ink no-underline shadow-card transition hover:shadow-lift"
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="t-s truncate">{name}</div>
          <div className="sm text-ink-2">
            ₦{formatNaira(contributionAmount)} {FREQ[frequency] ?? frequency}, {memberCount} {memberCount === 1 ? "member" : "members"}
          </div>
        </div>
        {right}
      </div>
      {paid ? (
        <div className="flex flex-col gap-2">
          <ProgressBar value={paid.confirmed} total={paid.total} label={`${paid.confirmed} of ${paid.total} paid`} />
          <div className="xs flex justify-between text-ink-2">
            <span>{round ? `Round ${round.number} of ${round.total}` : ""}</span>
            <span>
              {paid.confirmed} of {paid.total} paid
            </span>
          </div>
        </div>
      ) : null}
      {footer ? <div className="sm flex items-center gap-2 text-ink-2 [&_svg]:size-4">{footer}</div> : null}
    </Link>
  );
}
