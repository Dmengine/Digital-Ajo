import { Text as RNText, type TextProps } from "react-native";
import { useTheme, type TokenName } from "../../theme/colors";
import { type, type TypeName } from "../../theme/type";

/** Themed text. `variant` is a design text style; `color` is a token name. */
export function T({
  variant = "body",
  color = "ink",
  style,
  ...rest
}: TextProps & { variant?: TypeName; color?: TokenName | "white" | "sub" }) {
  const { c } = useTheme();
  const col = color === "white" ? "#FFFFFF" : color === "sub" ? "rgba(255,255,255,0.74)" : c[color];
  return <RNText {...rest} style={[type[variant], { color: col }, style]} />;
}
