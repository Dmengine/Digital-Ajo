import { formatNaira } from "./format";

/** Naira amount in the display face with a smaller raised ₦ (design: .amt .k). */
export function Amount({
  value,
  size = "m",
  className = "",
  compact,
}: {
  value: number;
  size?: "xl" | "l" | "m";
  className?: string;
  /** Pre-formatted text to show instead of the full number (e.g. "350k"). */
  compact?: string;
}) {
  return (
    <span className={`amt amt-${size} ${className}`}>
      <span className="k">₦</span>
      {compact ?? formatNaira(value)}
    </span>
  );
}
