import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useTheme } from "../../theme/colors";
import { AvatarStack } from "./Avatar";
import { ProgressBar } from "./Card";
import { StatusPill } from "./StatusPill";
import { T } from "./Text";
import { formatNaira } from "./format";

/** Group summary card (design: .card.gc). */
export function GroupCard({
  onPress,
  name,
  contributionAmount,
  frequency,
  memberCount,
  isAdmin,
  people,
  round,
  paid,
  badge,
  footer,
}: {
  onPress: () => void;
  name: string;
  contributionAmount: number;
  frequency: string;
  memberCount: number;
  isAdmin?: boolean;
  people?: Array<{ id: string; name?: string | null }>;
  round?: { number: number; total: number } | null;
  paid?: { confirmed: number; total: number } | null;
  badge?: ReactNode;
  footer?: ReactNode;
}) {
  const { c, shadow } = useTheme();
  const right = badge ?? (isAdmin ? <StatusPill kind="admin" /> : people?.length ? <AvatarStack people={people} /> : null);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${name}, ₦${formatNaira(contributionAmount)} ${frequency}, ${memberCount} members`}
      style={({ pressed }) => ({ backgroundColor: c.card, borderRadius: 20, boxShadow: shadow.card, padding: 20, gap: 16, opacity: pressed ? 0.9 : 1 })}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <T variant="t-s" numberOfLines={1}>
            {name}
          </T>
          <T variant="sm" color="ink-2">
            ₦{formatNaira(contributionAmount)} {frequency}, {memberCount} {memberCount === 1 ? "member" : "members"}
          </T>
        </View>
        {right}
      </View>
      {paid ? (
        <View style={{ gap: 8 }}>
          <ProgressBar value={paid.confirmed} total={paid.total} />
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <T variant="xs" color="ink-2">
              {round ? `Round ${round.number} of ${round.total}` : ""}
            </T>
            <T variant="xs" color="ink-2">
              {paid.confirmed} of {paid.total} paid
            </T>
          </View>
        </View>
      ) : null}
      {footer}
    </Pressable>
  );
}
