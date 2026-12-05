import { forwardRef, useState, type ReactNode } from "react";
import { TextInput, View, type TextInputProps } from "react-native";
import { useTheme } from "../../theme/colors";
import { fonts } from "../../theme/fonts";
import { type } from "../../theme/type";
import { T } from "./Text";

/** Labelled input with hint/error and the design focus ring. */
export const Input = forwardRef<TextInput, TextInputProps & { label: string; hint?: string; error?: string | null; prefix?: ReactNode; amount?: boolean }>(
  function Input({ label, hint, error, prefix, amount, style, onFocus, onBlur, ...rest }, ref) {
    const { c } = useTheme();
    const [focused, setFocused] = useState(false);
    const ring = error
      ? `inset 0px 0px 0px 2px ${c.bad}`
      : focused
        ? `inset 0px 0px 0px 2px ${c["indigo-2"]}, 0px 0px 0px 4px ${c["indigo-soft"]}`
        : `inset 0px 0px 0px 1.5px ${c.line}`;
    return (
      <View style={{ gap: 8 }}>
        <T variant="label" color="ink-2">
          {label}
        </T>
        <View
          style={{
            height: 54,
            borderRadius: 14,
            backgroundColor: c.card,
            boxShadow: ring,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            gap: 10,
          }}
        >
          {typeof prefix === "string" ? <T style={{ fontSize: 16, lineHeight: 20 }} color="ink-3">{prefix}</T> : prefix}
          <TextInput
            ref={ref}
            accessibilityLabel={label}
            accessibilityHint={error ?? hint}
            placeholderTextColor={c["ink-3"]}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            style={[
              amount ? type["amt-m"] : { fontFamily: fonts.body, fontSize: 16 },
              { flex: 1, color: c.ink, paddingVertical: 0, height: "100%" },
              style,
            ]}
            {...rest}
          />
        </View>
        {error ? (
          <T variant="xs" color="bad" style={{ fontFamily: fonts.body600 }}>
            {error}
          </T>
        ) : hint ? (
          <T variant="xs" color="ink-3">
            {hint}
          </T>
        ) : null}
      </View>
    );
  }
);
