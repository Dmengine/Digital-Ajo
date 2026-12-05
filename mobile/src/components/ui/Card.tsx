import type { ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import CircleAlert from "lucide-react-native/icons/circle-alert";
import ShieldCheck from "lucide-react-native/icons/shield-check";
import { useTheme } from "../../theme/colors";
import { T } from "./Text";

/** Design: .card (radius 20, soft shadow). */
export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { c, shadow } = useTheme();
  return <View style={[{ backgroundColor: c.card, borderRadius: 20, boxShadow: shadow.card }, style]}>{children}</View>;
}

/** Design: .note. tone="gold" is the confirm warning. */
export function Note({ children, tone = "indigo", icon = "alert" }: { children: string; tone?: "indigo" | "gold"; icon?: "alert" | "shield" }) {
  const { c } = useTheme();
  const Icon = icon === "shield" ? ShieldCheck : CircleAlert;
  return (
    <View style={{ flexDirection: "row", gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: tone === "gold" ? c["gold-soft"] : c["indigo-soft"] }}>
      <Icon size={20} color={tone === "gold" ? c.wait : c["indigo-text"]} style={{ marginTop: 1 }} />
      <T variant="sm" style={{ flex: 1, lineHeight: 19 }}>
        {children}
      </T>
    </View>
  );
}

/** Design: .bar — sunk track, green fill. */
export function ProgressBar({ value, total }: { value: number; total: number }) {
  const { c } = useTheme();
  const pct = total > 0 ? Math.min(100, Math.max(0, (value / total) * 100)) : 0;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: total, now: value }}
      style={{ height: 8, borderRadius: 99, backgroundColor: c.sunk, overflow: "hidden" }}
    >
      <View style={{ width: `${pct}%`, height: "100%", borderRadius: 99, backgroundColor: c.ok }} />
    </View>
  );
}
