import { Copy, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Amount } from "./Amount";
import { Avatar } from "./Avatar";
import { formatAccountNumber, shortDate } from "./format";

export type CollectorBank = {
  accountNumber: string;
  accountName: string | null;
  bankName: string | null;
  /** True only when the backend resolved the account name with the bank. */
  confirmed: boolean;
};

/** Adire money card: who collects this round and where to send it. */
export function CollectorCard({
  heading = "This round, send to",
  collector,
  amount,
  dueAt,
  bank,
  isYou,
}: {
  heading?: string;
  collector: { userId: string; name: string };
  amount?: number;
  dueAt?: string | null;
  bank: CollectorBank | null;
  isYou?: boolean;
}) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const copy = async () => {
    if (!bank) return;
    const text = [bank.bankName, bank.accountNumber, bank.accountName].filter(Boolean).join(" ");
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="adire flex flex-col gap-3.5 rounded-3xl p-5 shadow-card">
      <div className="flex items-center gap-3">
        <Avatar id={collector.userId} name={collector.name} size="l" />
        <div className="min-w-0 flex-1">
          <div className="sm sub">{heading}</div>
          <div className="t-m truncate text-white">{isYou ? "You" : collector.name}</div>
        </div>
        {amount !== undefined ? (
          <div className="text-right">
            <Amount value={amount} size="m" />
            {dueAt ? <div className="xs sub mt-1">by {shortDate(dueAt)}</div> : null}
          </div>
        ) : null}
      </div>

      {bank ? (
        <>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-2xl bg-white/10 px-4 py-3.5 text-[13.5px]">
            <dt className="text-white/65">Bank</dt>
            <dd className="m-0 text-right font-semibold">{bank.bankName ?? "—"}</dd>
            <dt className="text-white/65">Account</dt>
            <dd className="num m-0 text-right font-semibold">{formatAccountNumber(bank.accountNumber)}</dd>
            <dt className="text-white/65">Name</dt>
            <dd className="m-0 text-right font-semibold">{bank.accountName ?? "—"}</dd>
          </dl>
          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
              <Copy className="size-4" aria-hidden="true" />
              {copied === "ok" ? "Copied" : copied === "fail" ? "Couldn't copy" : "Copy details"}
            </button>
            {bank.confirmed ? (
              <span className="chip inline-flex h-[26px] items-center gap-1.5 rounded-full pl-2 pr-2.5 text-xs font-semibold">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Name checked
              </span>
            ) : null}
          </div>
          <span className="sr-only" aria-live="polite">
            {copied === "ok" ? "Bank details copied" : ""}
          </span>
        </>
      ) : (
        <p className="sm sub m-0">
          {isYou
            ? "Add your bank account in your profile so members can pay you."
            : `${collector.name} hasn't added a bank account yet. Ask them in the group chat.`}
        </p>
      )}
    </div>
  );
}
