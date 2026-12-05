import Check from "lucide-react-native/icons/check";
import { View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { useTheme } from "../../theme/colors";
import { fonts } from "../../theme/fonts";
import { Amount } from "./Amount";
import { avatarColor } from "./Avatar";
import { T } from "./Text";
import { compactNaira, firstName, initials } from "./format";

export type CircleMember = { userId: string; name: string; order: number; hasReceived: boolean };

/**
 * The ajo circle: members around a ring in payout order. Collected = faded + green tick,
 * this round's collector = larger with a marigold ring, you = indigo ring, green arc = progress.
 */
export function AjoCircle({
  members,
  currentRound,
  potAmount,
  meId,
  roundActive = true,
  size = 250,
}: {
  members: CircleMember[];
  currentRound: number;
  potAmount: number;
  meId?: string | null;
  roundActive?: boolean;
  size?: number;
}) {
  const { c } = useTheme();
  const sorted = [...members].sort((a, b) => a.order - b.order);
  const n = sorted.length || 1;
  const k = size / 250;
  const C = 125 * k;
  const R = 100 * k;
  const collected = sorted.filter((m) => m.hasReceived).length;
  const collector = roundActive ? sorted.find((m) => m.order === currentRound) : undefined;
  const end = (collected / n) * 2 * Math.PI;
  const x2 = C + R * Math.sin(end);
  const y2 = C - R * Math.cos(end);
  const label = `${collected} of ${n} members have collected.${
    collector ? ` Round ${currentRound} of ${n}: ${collector.userId === meId ? "you collect" : `${collector.name} collects`} this round.` : ""
  }`;
  const inset = 62 * k;

  return (
    <View style={{ width: size, height: size, alignSelf: "center" }} accessible accessibilityRole="image" accessibilityLabel={label}>
      <Svg width={size} height={size} style={{ position: "absolute" }}>
        <Circle cx={C} cy={C} r={R} fill="none" stroke={c.line} strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" />
        {collected >= n ? (
          <Circle cx={C} cy={C} r={R} fill="none" stroke={c.ok} strokeWidth={4} />
        ) : collected > 0 ? (
          <Path
            d={`M ${C} ${C - R} A ${R} ${R} 0 ${collected / n > 0.5 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`}
            fill="none"
            stroke={c.ok}
            strokeWidth={4}
            strokeLinecap="round"
          />
        ) : null}
      </Svg>

      <View style={{ position: "absolute", left: inset, top: inset, right: inset, bottom: inset, borderRadius: 999, backgroundColor: c.sunk, alignItems: "center", justifyContent: "center" }}>
        <T variant="xs" color="ink-2">
          {roundActive ? `Round ${currentRound} of ${n}` : `${n} rounds`}
        </T>
        <Amount value={potAmount} compact={compactNaira(potAmount)} style={{ marginVertical: 4 }} />
        {collector ? (
          <T variant="xs" color="ink-2">
            to {collector.userId === meId ? "you" : firstName(collector.name)}
          </T>
        ) : null}
      </View>

      {sorted.map((m, i) => {
        const a = (i / n) * 2 * Math.PI;
        const now = collector?.userId === m.userId;
        const me = m.userId === meId;
        const d = (now ? 56 : 44) * k;
        const ring = now
          ? `0px 0px 0px ${4 * k}px ${c.card}, 0px 0px 0px ${7 * k}px ${c.gold}`
          : me
            ? `0px 0px 0px ${4 * k}px ${c.card}, 0px 0px 0px ${6 * k}px ${c["indigo-2"]}`
            : `0px 0px 0px ${4 * k}px ${c.card}`;
        return (
          <View
            key={m.userId}
            style={{
              position: "absolute",
              left: C + R * Math.sin(a) - d / 2,
              top: C - R * Math.cos(a) - d / 2,
              width: d,
              height: d,
              borderRadius: d / 2,
              backgroundColor: avatarColor(m.userId),
              alignItems: "center",
              justifyContent: "center",
              boxShadow: ring,
              opacity: m.hasReceived && !now ? 0.5 : 1,
            }}
          >
            <T style={{ fontFamily: fonts.body700, fontSize: (now ? 15 : 12.5) * k, lineHeight: (now ? 19 : 16) * k, color: "#FFFFFF" }}>{initials(m.name)}</T>
            {m.hasReceived && !now ? (
              <View
                style={{
                  position: "absolute",
                  right: -3,
                  bottom: -3,
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: c.ok,
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: `0px 0px 0px 2px ${c.card}`,
                }}
              >
                <Check size={11} color="#FFFFFF" strokeWidth={3.5} />
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

export function AjoCircleLegend() {
  const { c } = useTheme();
  const item = (color: string, text: string) => (
    <View key={text} style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
      <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />
      <T variant="xs" color="ink-2">
        {text}
      </T>
    </View>
  );
  return (
    <View style={{ flexDirection: "row", justifyContent: "center", flexWrap: "wrap", gap: 16 }}>
      {item(c.ok, "Collected")}
      {item(c.gold, "This round")}
      {item(c["indigo-2"], "You")}
    </View>
  );
}
