import Bell from "lucide-react-native/icons/bell";
import Home from "lucide-react-native/icons/house";
import Plus from "lucide-react-native/icons/plus";
import User from "lucide-react-native/icons/user";
import Users from "lucide-react-native/icons/users";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../../theme/colors";
import { fonts } from "../../theme/fonts";
import { T } from "./Text";

export type TabKey = "home" | "groups" | "alerts" | "profile";

const TABS: Array<{ key: TabKey; label: string; Icon: typeof Home }> = [
  { key: "home", label: "Home", Icon: Home },
  { key: "groups", label: "Groups", Icon: Users },
  { key: "alerts", label: "Alerts", Icon: Bell },
  { key: "profile", label: "Profile", Icon: User },
];

/** Bottom tab bar with the centre "+" (new group) button. */
export function TabBar({ active, onTab, onCreate }: { active?: TabKey; onTab: (key: TabKey) => void; onCreate: () => void }) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const tab = (t: (typeof TABS)[number]) => {
    const on = t.key === active;
    const col = on ? c["indigo-text"] : c["ink-3"];
    return (
      <Pressable
        key={t.key}
        onPress={() => onTab(t.key)}
        accessibilityRole="tab"
        accessibilityState={{ selected: on }}
        accessibilityLabel={t.label}
        style={{ width: 64, alignItems: "center", gap: 3 }}
      >
        <t.Icon size={24} color={col} />
        <T style={{ fontFamily: fonts.body600, fontSize: 11.5, lineHeight: 15, color: col }}>{t.label}</T>
      </Pressable>
    );
  };
  return (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "flex-start",
        paddingTop: 10,
        paddingHorizontal: 12,
        paddingBottom: Math.max(insets.bottom, 12),
        backgroundColor: c.card,
        borderTopWidth: 1,
        borderTopColor: c["line-soft"],
      }}
    >
      {tab(TABS[0])}
      {tab(TABS[1])}
      <Pressable
        onPress={onCreate}
        accessibilityRole="button"
        accessibilityLabel="New group"
        style={({ pressed }) => ({
          marginTop: -26,
          width: 54,
          height: 54,
          borderRadius: 18,
          backgroundColor: c.indigo,
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0px 10px 20px -8px rgba(30,42,110,0.8)",
          transform: [{ scale: pressed ? 0.96 : 1 }],
        })}
      >
        <Plus size={24} color="#FFFFFF" strokeWidth={2.2} />
      </Pressable>
      {tab(TABS[2])}
      {tab(TABS[3])}
    </View>
  );
}
