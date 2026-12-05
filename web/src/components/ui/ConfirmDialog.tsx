import * as Dialog from "@radix-ui/react-dialog";
import { Check } from "lucide-react";
import type { ContributionStatus } from "../../api/groups.api";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { Note } from "./Note";
import { StatusPill, pillForStatus } from "./StatusPill";
import { firstName, formatNaira, relativeTime } from "./format";

/**
 * Every admin confirmation goes through this modal (mobile uses a bottom sheet).
 * Uses real names/amounts from the round.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  member,
  amount,
  collector,
  round,
  onConfirm,
  busy,
  error,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: { userId: string; name: string; status: ContributionStatus; markedPaidAt: string | null; reference: string | null };
  amount: number;
  collector: { name: string; bankName: string | null };
  round: { number: number; total: number };
  onConfirm: () => void;
  busy?: boolean;
  error?: string | null;
}) {
  const said = member.status === "marked_paid" && member.markedPaidAt;
  const naira = `₦${formatNaira(amount)}`;
  const mFirst = firstName(member.name);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-[var(--dim)]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 flex w-[min(460px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 flex-col gap-[18px] rounded-[28px] bg-card p-[22px] text-ink shadow-lift focus:outline-none">
          <div className="flex items-center gap-3">
            <Avatar id={member.userId} name={member.name} size="l" />
            <div className="min-w-0 flex-1">
              <Dialog.Title className="t-m truncate">{member.name}</Dialog.Title>
              <Dialog.Description className="sm m-0 text-ink-2">
                {said ? `Says they sent it ${relativeTime(member.markedPaidAt)}` : "Hasn't said they've paid yet"}
              </Dialog.Description>
            </div>
            <StatusPill kind={pillForStatus(member.status)} />
          </div>

          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-2xl bg-sunk px-4 py-3.5 text-[13.5px]">
            <dt className="text-ink-3">Amount</dt>
            <dd className="num m-0 text-right font-semibold">{naira}</dd>
            <dt className="text-ink-3">Sent to</dt>
            <dd className="m-0 text-right font-semibold">
              {collector.name}
              {collector.bankName ? `, ${collector.bankName}` : ""}
            </dd>
            <dt className="text-ink-3">Their reference</dt>
            <dd className="m-0 text-right font-semibold">{member.reference || "—"}</dd>
            <dt className="text-ink-3">Round</dt>
            <dd className="num m-0 text-right font-semibold">
              {round.number} of {round.total}
            </dd>
          </dl>

          <Note tone="gold">
            Has {firstName(collector.name)} told you they received {naira} from {mFirst}? Confirming marks {mFirst} as paid for
            everyone in the group.
          </Note>
          {error ? <p className="sm m-0 font-semibold text-bad">{error}</p> : null}

          <div className="flex gap-2.5">
            <Dialog.Close asChild>
              <Button variant="line" size="l" className="flex-1">
                Not yet
              </Button>
            </Dialog.Close>
            <Button variant="ok" size="l" className="flex-[1.4]" onClick={onConfirm} disabled={busy} icon={<Check strokeWidth={2.6} />}>
              {busy ? "Confirming…" : "Yes, confirm"}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
