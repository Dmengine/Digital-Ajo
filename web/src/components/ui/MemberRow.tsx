import { Undo2 } from "lucide-react";
import type { ReactNode } from "react";
import type { ContributionStatus } from "../../api/groups.api";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { StatusPill, pillForStatus } from "./StatusPill";

/**
 * One member in a round list (design: .member).
 * Admin view: "Confirm" (green when the member says they've paid, outlined otherwise) and
 * "Undo" once confirmed. Non-admins only ever see the status pill.
 */
export function MemberRow({
  userId,
  name,
  meta,
  status,
  collecting,
  isAdmin,
  onConfirm,
  onUndo,
  busy,
}: {
  userId: string;
  name: string;
  meta?: ReactNode;
  status?: ContributionStatus;
  /** This member is the round's collector (no contribution row). */
  collecting?: boolean;
  isAdmin?: boolean;
  onConfirm?: () => void;
  onUndo?: () => void;
  busy?: boolean;
}) {
  let right: ReactNode = null;
  if (collecting) right = <StatusPill kind="collecting" />;
  else if (status && isAdmin) {
    right =
      status === "confirmed" ? (
        <Button variant="text" size="m" className="!h-[38px] !px-1.5" onClick={onUndo} disabled={busy} icon={<Undo2 />}>
          Undo
        </Button>
      ) : (
        <Button variant={status === "marked_paid" ? "ok" : "line"} size="m" onClick={onConfirm} disabled={busy}>
          Confirm
        </Button>
      );
  } else if (status) right = <StatusPill kind={pillForStatus(status)} />;

  return (
    <div className="flex items-center gap-3 px-1 py-3 [&+&]:border-t [&+&]:border-line-soft">
      <Avatar id={userId} name={name} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-semibold leading-5">{name}</div>
        {meta ? <div className="truncate text-[12.5px] leading-[17px] text-ink-2">{meta}</div> : null}
      </div>
      {right}
    </div>
  );
}

/** Card wrapper for a list of MemberRows (design: .list). */
export function MemberList({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[20px] bg-card px-4 py-1 shadow-card ${className}`}>{children}</div>;
}
