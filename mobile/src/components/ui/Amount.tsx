import { View, type StyleProp, type ViewStyle } from "react-native";
import type { TokenName } from "../../theme/colors";
import { T } from "./Text";
import { formatNaira } from "./format";

/** Naira amount with a smaller raised ₦ (design: .amt .k). */
export function Amount({
  value,
  size = "m",
  color = "ink",
  compact,
  style,
}: {
  value: number;
  size?: "xl" | "l" | "m";
  color?: TokenName | "white";
  compact?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const variant = `amt-${size}` as const;
  const k = { xl: 22, l: 17.6, m: 11 }[size];
  const raise = { xl: 3, l: 3, m: 2 }[size];
  return (
    <View
      style={[{ flexDirection: "row", alignItems: "flex-start" }, style]}
      accessible
      accessibilityLabel={`${compact ?? formatNaira(value)} naira`}
    >
      <T variant={variant} color={color} style={{ fontSize: k, lineHeight: k + 4, marginTop: raise, marginRight: 2, opacity: 0.75, letterSpacing: 0 }}>
        ₦
      </T>
      <T variant={variant} color={color}>
        {compact ?? formatNaira(value)}
      </T>
    </View>
  );
}
