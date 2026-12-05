import { HandCoins } from "lucide-react";

export const NON_CUSTODIAL_NOTICE =
  "ContriPay does not hold your money. Contributions are paid directly between group members.";

export function NonCustodialNotice({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-lg border border-ok/20 bg-ok/5 p-4 text-sm text-ink-2 ${className}`}
    >
      <HandCoins size={18} className="mt-0.5 shrink-0 text-ok" />
      <p>{NON_CUSTODIAL_NOTICE}</p>
    </div>
  );
}
