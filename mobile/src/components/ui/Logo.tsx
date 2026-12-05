import { View } from "react-native";
import Svg, { Circle, Rect } from "react-native-svg";
import { fonts } from "../../theme/fonts";
import { T } from "./Text";

/** ContriPay mark: indigo rounded square, dashed white circle, marigold dot. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <Rect width={32} height={32} rx={10} fill="#1E2A6E" />
      <Circle cx={16} cy={16} r={8.5} fill="none" stroke="#FFFFFF" strokeWidth={2.2} strokeDasharray="4.2 2.4" strokeLinecap="round" />
      <Circle cx={16} cy={7.5} r={3.2} fill="#F2B33D" />
    </Svg>
  );
}

export function Logo({ size = 30, light }: { size?: number; light?: boolean }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }} accessible accessibilityLabel="ContriPay">
      <LogoMark size={size} />
      <T color={light ? "white" : "ink"} style={{ fontFamily: fonts.display700, fontSize: 19, lineHeight: 24, letterSpacing: -0.3 }}>
        ContriPay
      </T>
    </View>
  );
}
