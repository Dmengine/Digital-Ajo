import Check from "lucide-react-native/icons/check";
import { useEffect, useState } from "react";
import { AccessibilityInfo, Modal, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { ContributionStatus } from "../../api/groups.api";
import { useTheme } from "../../theme/colors";
import { fonts } from "../../theme/fonts";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { Note } from "./Card";
import { StatusPill, pillForStatus } from "./StatusPill";
import { T } from "./Text";
import { firstName, formatNaira, relativeTime } from "./format";

/** Bottom sheet every admin confirmation goes through. Real names and amounts only. */
export function ConfirmSheet({
  visible,
  onClose,
  member,
  amount,
  collector,
  round,
  onConfirm,
  busy,
  error,
}: {
  visible: boolean;
  onClose: () => void;
  member: { userId: string; name: string; status: ContributionStatus; markedPaidAt: string | null; reference: string | null };
  amount: number;
  collector: { name: string; bankName: string | null };
  round: { number: number; total: number };
  onConfirm: () => void;
  busy?: boolean;
  error?: string | null;
}) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
  }, []);
  const said = member.status === "marked_paid" && member.markedPaidAt;
  const naira = `₦${formatNaira(amount)}`;
  const mFirst = firstName(member.name);
  const row = (k: string, v: string) => (
    <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 16 }}>
      <T variant="sm" color="ink-3" style={{ fontSize: 13.5 }}>
        {k}
      </T>
      <T variant="sm" style={{ fontFamily: fonts.body600, fontSize: 13.5, flexShrink: 1, textAlign: "right" }}>
        {v}
      </T>
    </View>
  );

  return (
    <Modal visible={visible} transparent animationType={reduceMotion ? "none" : "slide"} onRequestClose={onClose} statusBarTranslucent>
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <Pressable style={{ position: "absolute", inset: 0, backgroundColor: c.dim }} onPress={onClose} accessibilityLabel="Close" accessibilityRole="button" />
        <View
          accessibilityViewIsModal
          style={{ backgroundColor: c.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingTop: 12, paddingHorizontal: 22, paddingBottom: 24 + insets.bottom, gap: 18 }}
        >
          <View style={{ width: 40, height: 5, borderRadius: 9, backgroundColor: c.line, alignSelf: "center" }} />
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Avatar id={member.userId} name={member.name} size="l" />
            <View style={{ flex: 1, minWidth: 0 }}>
              <T variant="t-m" numberOfLines={1} accessibilityRole="header">
                {member.name}
              </T>
              <T variant="sm" color="ink-2">
                {said ? `Says they sent it ${relativeTime(member.markedPaidAt)}` : "Hasn't said they've paid yet"}
              </T>
            </View>
            <StatusPill kind={pillForStatus(member.status)} />
          </View>
          <View style={{ backgroundColor: c.sunk, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 }}>
            {row("Amount", naira)}
            {row("Sent to", collector.bankName ? `${collector.name}, ${collector.bankName}` : collector.name)}
            {row("Their reference", member.reference || "—")}
            {row("Round", `${round.number} of ${round.total}`)}
          </View>
          <Note tone="gold">{`Has ${firstName(collector.name)} told you they received ${naira} from ${mFirst}? Confirming marks ${mFirst} as paid for everyone in the group.`}</Note>
          {error ? (
            <T variant="sm" color="bad" style={{ fontFamily: fonts.body600 }}>
              {error}
            </T>
          ) : null}
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Button variant="line" label="Not yet" onPress={onClose} style={{ flex: 1 }} />
            <Button variant="ok" label="Yes, confirm" icon={<Check />} onPress={onConfirm} loading={busy} style={{ flex: 1.4 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}
