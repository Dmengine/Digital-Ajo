import { CircleAlert, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

/** Design: .note — soft info box. tone="gold" is the confirm warning. */
export function Note({ children, tone = "indigo", icon }: { children: ReactNode; tone?: "indigo" | "gold"; icon?: "alert" | "shield" }) {
  const Icon = icon === "shield" ? ShieldCheck : CircleAlert;
  return (
    <div className={`flex gap-3 rounded-2xl px-4 py-3.5 text-[13px] leading-[19px] text-ink ${tone === "gold" ? "bg-gold-soft" : "bg-indigo-soft"}`}>
      <Icon className={`mt-px size-5 flex-none ${tone === "gold" ? "text-wait" : "text-indigo-text"}`} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
