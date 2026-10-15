import { Pressable, View } from "react-native";
import { useTheme } from "../../theme/colors";
import { fonts } from "../../theme/fonts";
import { T } from "./Text";

export function Segmented<V extends string>({
  options,
  value,
  onChange,
  label,
  compact,
}: {
  options: Array<{ value: V; label: string }>;
  value: V;
  onChange: (v: V) => void;
  label: string;
  compact?: boolean;
}) {
  const { c, shadow } = useTheme();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ flexDirection: "row", backgroundColor: c.sunk, borderRadius: 14, padding: compact ? 3 : 4, gap: 4 }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            style={{ flex: 1, paddingVertical: compact ? 8 : 10, borderRadius: 11, alignItems: "center", backgroundColor: on ? c.card : "transparent", boxShadow: on ? shadow.card : undefined }}
          >
            <T style={{ fontFamily: fonts.body600, fontSize: compact ? 13 : 14, lineHeight: 18, color: on ? c.ink : c["ink-2"] }}>{o.label}</T>
          </Pressable>
        );
      })}
    </View>
  );
}
