import type { TextStyle } from "react-native";
import { fonts } from "./fonts";

/** Text styles matching the design classes (t-xl ... xs). */
export const type = {
  "t-xl": { fontFamily: fonts.display700, fontSize: 30, lineHeight: 36, letterSpacing: -0.8 },
  "t-l": { fontFamily: fonts.display700, fontSize: 24, lineHeight: 30, letterSpacing: -0.5 },
  "t-m": { fontFamily: fonts.display600, fontSize: 19, lineHeight: 26, letterSpacing: -0.3 },
  "t-s": { fontFamily: fonts.display600, fontSize: 16, lineHeight: 22, letterSpacing: -0.1 },
  "amt-xl": { fontFamily: fonts.display700, fontSize: 40, lineHeight: 44, letterSpacing: -1, fontVariant: ["tabular-nums"] },
  "amt-l": { fontFamily: fonts.display700, fontSize: 32, lineHeight: 36, letterSpacing: -1, fontVariant: ["tabular-nums"] },
  "amt-m": { fontFamily: fonts.display700, fontSize: 20, lineHeight: 24, letterSpacing: -0.4, fontVariant: ["tabular-nums"] },
  body: { fontFamily: fonts.body, fontSize: 14, lineHeight: 21 },
  "body-l": { fontFamily: fonts.body, fontSize: 15.5, lineHeight: 23 },
  sm: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18 },
  xs: { fontFamily: fonts.body, fontSize: 12, lineHeight: 16 },
  label: { fontFamily: fonts.body600, fontSize: 13, lineHeight: 18 },
} satisfies Record<string, TextStyle>;

export type TypeName = keyof typeof type;
