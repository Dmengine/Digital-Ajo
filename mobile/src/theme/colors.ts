import { useColorScheme } from "react-native";

/**
 * ContriPay design tokens, mirrored from web/src/index.css (source: the design reference).
 * Token names are identical on web and mobile.
 */
export type TokenName =
  | "paper" | "card" | "sunk" | "line" | "line-soft"
  | "ink" | "ink-2" | "ink-3"
  | "indigo" | "indigo-2" | "indigo-soft" | "on-indigo" | "indigo-text"
  | "gold" | "gold-soft" | "on-gold" | "gold-text"
  | "ok" | "ok-soft" | "wait" | "wait-soft" | "bad" | "bad-soft"
  | "dim";

export type Palette = Record<TokenName, string>;

export const light: Palette = {
  paper: "#F3F4F8",
  card: "#FFFFFF",
  sunk: "#EBEDF4",
  line: "#E1E4EE",
  "line-soft": "#ECEEF4",
  ink: "#141A33",
  "ink-2": "#565E7C",
  "ink-3": "#8D93AB",
  indigo: "#1E2A6E",
  "indigo-2": "#2D3C9A",
  "indigo-soft": "#E6E9FA",
  "on-indigo": "#FFFFFF",
  "indigo-text": "#2D3C9A",
  gold: "#F2B33D",
  "gold-soft": "#FFF3D6",
  "on-gold": "#3A2600",
  "gold-text": "#8A5A00",
  ok: "#11845A",
  "ok-soft": "#DFF4EA",
  wait: "#A86200",
  "wait-soft": "#FFF0D4",
  bad: "#BF3B2B",
  "bad-soft": "#FCE6E2",
  dim: "rgba(14,17,34,0.5)",
};

export const dark: Palette = {
  ...light,
  paper: "#0D1020",
  card: "#161A30",
  sunk: "#1E2340",
  line: "#272D4D",
  "line-soft": "#20253F",
  ink: "#EEF0F8",
  "ink-2": "#A8AEC8",
  "ink-3": "#6F7699",
  indigo: "#2A3790",
  "indigo-2": "#8E9BF2",
  "indigo-soft": "#232A55",
  "indigo-text": "#AEB8FF",
  "gold-soft": "#3A2E14",
  "gold-text": "#F2B33D",
  ok: "#3DD68C",
  "ok-soft": "#123326",
  wait: "#F2B33D",
  "wait-soft": "#33280F",
  bad: "#FF8A78",
  "bad-soft": "#3A1C18",
  dim: "rgba(0,0,0,0.6)",
};

export const shadows = {
  light: {
    card: "0px 1px 2px rgba(20,26,51,0.05), 0px 8px 24px -12px rgba(20,26,51,0.18)",
    lift: "0px 30px 60px -24px rgba(20,26,51,0.35)",
  },
  dark: {
    card: "0px 1px 2px rgba(0,0,0,0.3), 0px 8px 24px -12px rgba(0,0,0,0.6)",
    lift: "0px 30px 60px -24px rgba(0,0,0,0.8)",
  },
};

/** Fixed avatar palette (design h1..h8). Same in light and dark. */
export const AVATAR_COLORS = ["#5B6BD6", "#D9774B", "#2E9C78", "#B4558E", "#C9962B", "#4C8FC4", "#7A62C9", "#3F4A73"];

export type Theme = { c: Palette; shadow: (typeof shadows)["light"]; scheme: "light" | "dark" };

/** Current palette, following the system light/dark setting. */
export function useTheme(): Theme {
  const scheme = useColorScheme() === "dark" ? "dark" : "light";
  return { c: scheme === "dark" ? dark : light, shadow: shadows[scheme], scheme };
}

/**
 * LEGACY: static names used by screens that haven't been rebuilt yet (phase 3).
 * Mapped onto the light tokens so no old palette colours remain. Do not use in new code.
 */
export const colors = {
  bg: light.paper,
  panel: light.card,
  panelElevated: light.sunk,
  text: light.ink,
  muted: light["ink-2"],
  brand: light["indigo-text"],
  brandSoft: light["indigo-2"],
  accent: light.ok,
  warning: light.wait,
  border: light.line,
  borderSoft: light.line,
  danger: light.bad,
  inkOnAccent: "#FFFFFF",
  inkOnBrand: "#FFFFFF",
};
