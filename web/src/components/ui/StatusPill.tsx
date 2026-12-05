import { Check, CircleAlert, CircleMinus, Clock, RotateCw } from "lucide-react";
import type { ReactNode } from "react";
import type { ContributionStatus } from "../../api/groups.api";

export type PillKind = "paid" | "waiting" | "none" | "missed" | "collecting" | "admin";

const STYLE: Record<PillKind, { cls: string; icon: ReactNode; label: string }> = {
  paid: { cls: "bg-ok-soft text-ok", icon: <Check strokeWidth={2.6} />, label: "Paid" },
  waiting: { cls: "bg-wait-soft text-wait", icon: <Clock strokeWidth={2.2} />, label: "Waiting" },
  none: { cls: "bg-sunk text-ink-2", icon: <CircleMinus strokeWidth={2.2} />, label: "Not paid" },
  missed: { cls: "bg-bad-soft text-bad", icon: <CircleAlert />, label: "Missed" },
  collecting: { cls: "bg-gold-soft text-gold-text", icon: <RotateCw strokeWidth={2.2} />, label: "Collecting" },
  admin: { cls: "bg-indigo-soft text-indigo-text", icon: null, label: "Admin" },
};

/** Maps the backend contribution status to a pill. Only an admin confirmation counts as paid. */
export function pillForStatus(status: ContributionStatus): PillKind {
  switch (status) {
    case "confirmed":
      return "paid";
    case "marked_paid":
      return "waiting";
    case "defaulted":
      return "missed";
    default:
      return "none";
  }
}

export function StatusPill({ kind, label, className = "" }: { kind: PillKind; label?: string; className?: string }) {
  const s = STYLE[kind];
  return (
    <span
      className={`inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-full pr-2.5 text-xs font-semibold [&_svg]:size-3.5 ${
        s.icon ? "pl-2" : "pl-2.5"
      } ${s.cls} ${className}`}
    >
      {s.icon}
      {label ?? s.label}
    </span>
  );
}
