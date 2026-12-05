/** Shared formatting for amounts, dates and names (no sample data). */

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(Math.round(amount || 0));
}

/** 350000 -> "350k", 1250000 -> "1.25m". */
export function compactNaira(amount: number): string {
  const n = Math.round(amount || 0);
  if (n >= 1_000_000) return `${+(n / 1_000_000).toFixed(2)}m`;
  if (n >= 1_000) return `${+(n / 1_000).toFixed(1)}k`;
  return String(n);
}

export function firstName(name?: string | null): string {
  return (name ?? "").trim().split(/\s+/)[0] || "Member";
}

export function initials(name?: string | null): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** "0123456789" -> "0123 456 789" */
export function formatAccountNumber(n: string): string {
  const d = n.replace(/\D/g, "");
  return d.length === 10 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : n;
}

/** "Fri 31 Oct" */
export function shortDate(iso?: string | Date | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

/** "2 hours ago", "in 16 days" */
export function relativeTime(iso?: string | Date | null, now = Date.now()): string {
  if (!iso) return "";
  const diff = new Date(iso).getTime() - now;
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const abs = Math.abs(diff);
  const min = 60_000, hour = 60 * min, day = 24 * hour;
  if (abs < hour) return rtf.format(Math.round(diff / min), "minute");
  if (abs < day) return rtf.format(Math.round(diff / hour), "hour");
  return rtf.format(Math.round(diff / day), "day");
}
