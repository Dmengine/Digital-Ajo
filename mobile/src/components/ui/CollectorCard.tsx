import * as Clipboard from "expo-clipboard";
import Copy from "lucide-react-native/icons/copy";
import ShieldCheck from "lucide-react-native/icons/shield-check";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { fonts } from "../../theme/fonts";
import { Adire } from "./Adire";
import { Amount } from "./Amount";
import { Avatar } from "./Avatar";
import { T } from "./Text";
import { formatAccountNumber, shortDate } from "./format";

export type CollectorBank = { accountNumber: string; accountName: string | null; bankName: string | null; confirmed: boolean };

/** Adire money card: who collects this round and where to send it. */
export function CollectorCard({
  heading = "This round, send to",
  collector,
  amount,
  dueAt,
  bank,
  isYou,
}: {
  heading?: string;
  collector: { userId: string; name: string };
  amount?: number;
  dueAt?: string | null;
  bank: CollectorBank | null;
  isYou?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const row = (k: string, v: string) => (
    <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 16 }}>
      <T variant="sm" style={{ color: "rgba(255,255,255,0.65)", fontSize: 13.5 }}>
        {k}
      </T>
      <T variant="sm" color="white" style={{ fontFamily: fonts.body600, fontSize: 13.5, flexShrink: 1, textAlign: "right" }}>
        {v}
      </T>
    </View>
  );
  return (
    <Adire style={{ padding: 20, gap: 14 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Avatar id={collector.userId} name={collector.name} size="l" />
        <View style={{ flex: 1, minWidth: 0 }}>
          <T variant="sm" color="sub">
            {heading}
          </T>
          <T variant="t-m" color="white" numberOfLines={1}>
            {isYou ? "You" : collector.name}
          </T>
        </View>
        {amount !== undefined ? (
          <View style={{ alignItems: "flex-end" }}>
            <Amount value={amount} color="white" />
            {dueAt ? (
              <T variant="xs" color="sub" style={{ marginTop: 4 }}>
                by {shortDate(dueAt)}
              </T>
            ) : null}
          </View>
        ) : null}
      </View>
      {bank ? (
        <>
          <View style={{ backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 }}>
            {row("Bank", bank.bankName ?? "—")}
            {row("Account", formatAccountNumber(bank.accountNumber))}
            {row("Name", bank.accountName ?? "—")}
          </View>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Copy bank details"
              hitSlop={8}
              onPress={async () => {
                await Clipboard.setStringAsync([bank.bankName, bank.accountNumber, bank.accountName].filter(Boolean).join(" "));
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
            >
              <Copy size={16} color="#FFFFFF" />
              <T color="white" style={{ fontFamily: fonts.body600, fontSize: 14 }}>
                {copied ? "Copied" : "Copy details"}
              </T>
            </Pressable>
            {bank.confirmed ? (
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6, height: 26, paddingLeft: 8, paddingRight: 10, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.15)" }}>
                <ShieldCheck size={14} color="#FFFFFF" />
                <T color="white" style={{ fontFamily: fonts.body600, fontSize: 12 }}>
                  Name checked
                </T>
              </View>
            ) : null}
          </View>
        </>
      ) : (
        <T variant="sm" color="sub">
          {isYou ? "Add your bank account in your profile so members can pay you." : `${collector.name} hasn't added a bank account yet. Ask them in the group chat.`}
        </T>
      )}
    </Adire>
  );
}
