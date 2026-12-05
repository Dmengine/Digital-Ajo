import type { ReactElement } from "react";
import { ActivityIndicator, Pressable, View, type StyleProp, type ViewStyle } from "react-native";
import { useTheme } from "../../theme/colors";
import { fonts } from "../../theme/fonts";
import { T } from "./Text";
import { cloneIcon } from "./icon";

export type ButtonVariant = "primary" | "line" | "soft" | "ok" | "gold" | "text" | "white" | "chip";

/** Design buttons: primary (indigo), line, soft, ok (green), gold, text; white/chip for adire cards. */
export function Button({
  label,
  onPress,
  variant = "primary",
  size = "l",
  block,
  icon,
  disabled,
  loading,
  style,
  accessibilityLabel,
}: {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: "l" | "m";
  block?: boolean;
  icon?: ReactElement;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}) {
  const { c } = useTheme();
  const bg: Record<ButtonVariant, string> = {
    primary: c.indigo,
    line: c.card,
    soft: c["indigo-soft"],
    ok: c.ok,
    gold: c.gold,
    text: "transparent",
    white: "#FFFFFF",
    chip: "rgba(255,255,255,0.15)",
  };
  const fg: Record<ButtonVariant, string> = {
    primary: c["on-indigo"],
    line: c.ink,
    soft: c["indigo-text"],
    ok: "#FFFFFF",
    gold: c["on-gold"],
    text: c["indigo-text"],
    white: "#1E2A6E",
    chip: "#FFFFFF",
  };
  const isText = variant === "text";
  const h = isText ? undefined : size === "l" ? 54 : 38;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!(disabled || loading), busy: !!loading }}
      hitSlop={isText ? 8 : undefined}
      style={({ pressed }) => [
        {
          height: h,
          paddingHorizontal: isText ? 0 : size === "l" ? 22 : 14,
          borderRadius: size === "l" ? 14 : 11,
          backgroundColor: bg[variant],
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          gap: 8,
          alignSelf: block ? "stretch" : "auto",
          opacity: disabled ? 0.6 : 1,
          transform: [{ scale: pressed && !isText ? 0.98 : 1 }],
          boxShadow:
            variant === "line"
              ? `inset 0px 0px 0px 1.5px ${c.line}`
              : variant === "primary"
                ? "0px 6px 16px -8px rgba(30,42,110,0.7)"
                : undefined,
        },
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={fg[variant]} size="small" /> : icon ? <View>{cloneIcon(icon, fg[variant], 18)}</View> : null}
      <T style={{ fontFamily: fonts.body600, fontSize: size === "l" ? 16 : 14, lineHeight: 20, color: fg[variant] }}>{label}</T>
    </Pressable>
  );
}
