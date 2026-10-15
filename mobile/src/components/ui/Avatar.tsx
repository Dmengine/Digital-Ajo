import { Image, View } from "react-native";
import { AVATAR_COLORS, useTheme } from "../../theme/colors";
import { fonts } from "../../theme/fonts";
import { T } from "./Text";
import { initials } from "./format";

export function avatarColor(id?: string | null): string {
  const s = id ?? "";
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

const SIZES = { s: [30, 11], m: [40, 13], l: [52, 16], xl: [76, 24] } as const;

export function Avatar({
  id,
  name,
  size = "m",
  imageUrl,
  ring,
}: {
  id?: string | null;
  name?: string | null;
  size?: keyof typeof SIZES;
  imageUrl?: string | null;
  /** Extra boxShadow ring (e.g. stacked avatars). */
  ring?: string;
}) {
  const [d, fs] = SIZES[size];
  const base = { width: d, height: d, borderRadius: d / 2, boxShadow: ring } as const;
  if (imageUrl) return <Image source={{ uri: imageUrl }} style={base} accessibilityIgnoresInvertColors />;
  return (
    <View style={[base, { backgroundColor: avatarColor(id), alignItems: "center", justifyContent: "center" }]} importantForAccessibility="no-hide-descendants">
      <T style={{ fontFamily: fonts.body700, fontSize: fs, lineHeight: fs + 4, color: "#FFFFFF", letterSpacing: 0.2 }}>{initials(name)}</T>
    </View>
  );
}

export function AvatarStack({ people, max = 3 }: { people: Array<{ id: string; name?: string | null }>; max?: number }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: "row" }} accessible accessibilityLabel={`${people.length} members`}>
      {people.slice(0, max).map((p, i) => (
        <View key={p.id} style={{ marginLeft: i ? -8 : 0 }}>
          <Avatar id={p.id} name={p.name} size="s" ring={`0px 0px 0px 2.5px ${c.card}`} />
        </View>
      ))}
    </View>
  );
}
