/** Shared formatting (no sample data). Mirrors web/src/components/ui/format.ts. */

export function formatNaira(amount: number): string {
  return Math.round(amount || 0).toLocaleString("en-NG");
}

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

export function formatAccountNumber(n: string): string {
  const d = n.replace(/\D/g, "");
  return d.length === 10 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : n;
}

export function shortDate(iso?: string | Date | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

export function relativeTime(iso?: string | Date | null, now = Date.now()): string {
  if (!iso) return "";
  const diff = new Date(iso).getTime() - now;
  const abs = Math.abs(diff);
  const min = 60_000, hour = 60 * min, day = 24 * hour;
  const [n, unit] = abs < hour ? [Math.round(abs / min), "minute"] : abs < day ? [Math.round(abs / hour), "hour"] : [Math.round(abs / day), "day"];
  if (n === 0) return "just now";
  const label = `${n} ${unit}${n === 1 ? "" : "s"}`;
  return diff < 0 ? `${label} ago` : `in ${label}`;
}
