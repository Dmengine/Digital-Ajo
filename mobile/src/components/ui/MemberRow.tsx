import Undo2 from "lucide-react-native/icons/undo-2";
import type { ReactNode } from "react";
import { View } from "react-native";
import type { ContributionStatus } from "../../api/groups.api";
import { useTheme } from "../../theme/colors";
import { fonts } from "../../theme/fonts";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { StatusPill, pillForStatus } from "./StatusPill";
import { T } from "./Text";

/**
 * Member in a round list. Admin sees "Confirm" (green if the member says they've paid,
 * outlined otherwise) and "Undo" once confirmed. Non-admins only see the status pill.
 */
export function MemberRow({
  userId,
  name,
  meta,
  status,
  collecting,
  isAdmin,
  onConfirm,
  onUndo,
  busy,
  first,
}: {
  userId: string;
  name: string;
  meta?: string;
  status?: ContributionStatus;
  collecting?: boolean;
  isAdmin?: boolean;
  onConfirm?: () => void;
  onUndo?: () => void;
  busy?: boolean;
  /** First row in a list (no divider above). */
  first?: boolean;
}) {
  const { c } = useTheme();
  let right: ReactNode = null;
  if (collecting) right = <StatusPill kind="collecting" />;
  else if (status && isAdmin) {
    right =
      status === "confirmed" ? (
        <Button variant="text" size="m" label="Undo" icon={<Undo2 />} onPress={onUndo} disabled={busy} accessibilityLabel={`Undo confirmation for ${name}`} style={{ paddingHorizontal: 6 }} />
      ) : (
        <Button variant={status === "marked_paid" ? "ok" : "line"} size="m" label="Confirm" onPress={onConfirm} disabled={busy} accessibilityLabel={`Confirm ${name}'s payment`} />
      );
  } else if (status) right = <StatusPill kind={pillForStatus(status)} />;

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, paddingHorizontal: 4, borderTopWidth: first ? 0 : 1, borderTopColor: c["line-soft"] }}>
      <Avatar id={userId} name={name} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <T numberOfLines={1} style={{ fontFamily: fonts.body600, fontSize: 15, lineHeight: 20, color: c.ink }}>
          {name}
        </T>
        {meta ? (
          <T numberOfLines={1} style={{ fontFamily: fonts.body, fontSize: 12.5, lineHeight: 17, color: c["ink-2"] }}>
            {meta}
          </T>
        ) : null}
      </View>
      {right}
    </View>
  );
}

/** Card wrapper for rows (design: .list). */
export function MemberList({ children }: { children: ReactNode }) {
  const { c, shadow } = useTheme();
  return <View style={{ backgroundColor: c.card, borderRadius: 20, boxShadow: shadow.card, paddingHorizontal: 16, paddingVertical: 4 }}>{children}</View>;
}
