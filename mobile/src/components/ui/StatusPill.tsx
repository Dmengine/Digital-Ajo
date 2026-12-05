import Check from "lucide-react-native/icons/check";
import CircleAlert from "lucide-react-native/icons/circle-alert";
import CircleMinus from "lucide-react-native/icons/circle-minus";
import Clock from "lucide-react-native/icons/clock";
import RotateCw from "lucide-react-native/icons/rotate-cw";
import { View } from "react-native";
import type { ContributionStatus } from "../../api/groups.api";
import { useTheme, type TokenName } from "../../theme/colors";
import { fonts } from "../../theme/fonts";
import { T } from "./Text";

export type PillKind = "paid" | "waiting" | "none" | "missed" | "collecting" | "admin";

const STYLE: Record<PillKind, { bg: TokenName; fg: TokenName; label: string; Icon: typeof Check | null; sw: number }> = {
  paid: { bg: "ok-soft", fg: "ok", label: "Paid", Icon: Check, sw: 2.6 },
  waiting: { bg: "wait-soft", fg: "wait", label: "Waiting", Icon: Clock, sw: 2.2 },
  none: { bg: "sunk", fg: "ink-2", label: "Not paid", Icon: CircleMinus, sw: 2.2 },
  missed: { bg: "bad-soft", fg: "bad", label: "Missed", Icon: CircleAlert, sw: 2 },
  collecting: { bg: "gold-soft", fg: "gold-text", label: "Collecting", Icon: RotateCw, sw: 2.2 },
  admin: { bg: "indigo-soft", fg: "indigo-text", label: "Admin", Icon: null, sw: 2 },
};

/** Only an admin confirmation counts as paid. */
export function pillForStatus(status: ContributionStatus): PillKind {
  if (status === "confirmed") return "paid";
  if (status === "marked_paid") return "waiting";
  if (status === "defaulted") return "missed";
  return "none";
}

export function StatusPill({ kind, label, onAdire }: { kind: PillKind; label?: string; onAdire?: boolean }) {
  const { c } = useTheme();
  const s = STYLE[kind];
  const fg = onAdire ? "#FFFFFF" : c[s.fg];
  return (
    <View
      accessible
      accessibilityLabel={label ?? s.label}
      style={{
        height: 26,
        borderRadius: 999,
        paddingLeft: s.Icon ? 8 : 10,
        paddingRight: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: onAdire ? "rgba(255,255,255,0.15)" : c[s.bg],
        alignSelf: "flex-start",
      }}
    >
      {s.Icon ? <s.Icon size={14} color={fg} strokeWidth={s.sw} /> : null}
      <T style={{ fontFamily: fonts.body600, fontSize: 12, lineHeight: 16, color: fg }}>{label ?? s.label}</T>
    </View>
  );
}
