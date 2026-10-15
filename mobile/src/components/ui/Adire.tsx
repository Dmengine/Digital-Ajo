import { useId, type ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Circle, Defs, G, LinearGradient, Mask, Path, Pattern, Rect, Stop } from "react-native-svg";
import { useTheme } from "../../theme/colors";

/**
 * Adire surface: indigo with the resist-dye pattern fading in from the left.
 * Use ONLY for money moments (next payment, collector card, create-group summary, Admin Pro).
 */
export function Adire({ children, style, radius = 24 }: { children?: ReactNode; style?: StyleProp<ViewStyle>; radius?: number }) {
  const { c, shadow } = useTheme();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <View style={[{ backgroundColor: c.indigo, borderRadius: radius, overflow: "hidden", boxShadow: shadow.card }, style]}>
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none" aria-hidden>
        <Defs>
          <Pattern id={`p${id}`} patternUnits="userSpaceOnUse" width={56} height={56}>
            <G fill="none" stroke="#FFFFFF" strokeWidth={1.6}>
              <Circle cx={14} cy={14} r={9} />
              <Circle cx={14} cy={14} r={4} />
              <Circle cx={42} cy={42} r={9} />
              <Circle cx={42} cy={42} r={4} />
              <Path d="M34 8h16M34 14h16M34 20h16M6 34h16M6 40h16M6 46h16" strokeLinecap="round" strokeDasharray="2 4" />
            </G>
          </Pattern>
          {/* ≈ CSS linear-gradient(115deg, transparent 25%, #000 85%) */}
          <LinearGradient id={`g${id}`} x1="0" y1="0.21" x2="1" y2="0.79">
            <Stop offset="0.25" stopColor="#FFFFFF" stopOpacity={0} />
            <Stop offset="0.85" stopColor="#FFFFFF" stopOpacity={1} />
          </LinearGradient>
          <Mask id={`m${id}`}>
            <Rect width="100%" height="100%" fill={`url(#g${id})`} />
          </Mask>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#p${id})`} mask={`url(#m${id})`} opacity={0.16} />
      </Svg>
      {children}
    </View>
  );
}
