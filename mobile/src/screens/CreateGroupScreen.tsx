import DateTimePicker, { type DateTimePickerEvent } from "@react-native-community/datetimepicker";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import Calendar from "lucide-react-native/icons/calendar";
import ChevronLeft from "lucide-react-native/icons/chevron-left";
import { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { createGroup } from "../api/groups.api";
import { extractApiMessage } from "../api/client";
import { Adire, Amount, Button, Input, Note, Segmented, T, formatNaira } from "../components/ui";
import type { RootStackParamList } from "../navigation/types";
import { useAuth } from "../store/AuthContext";
import { useTheme } from "../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "CreateGroup">;
type Frequency = "daily" | "weekly" | "monthly";

const DAY = 24 * 60 * 60 * 1000;
// Membership locks 48h before the first due date, so leave time for people to join.
const MIN_LEAD_DAYS = 3;

function addPeriods(date: Date, frequency: Frequency, n: number): Date {
  const d = new Date(date);
  if (frequency === "daily") d.setDate(d.getDate() + n);
  else if (frequency === "weekly") d.setDate(d.getDate() + 7 * n);
  else d.setDate(d.getDate() + 30 * n); // matches the backend's 30-day month
  return d;
}

const monthYear = (d: Date) => d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
const longDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function CreateGroupScreen({ navigation }: Props) {
  const { c, scheme } = useTheme();
  const { user } = useAuth();
  const minDate = useMemo(() => new Date(Date.now() + MIN_LEAD_DAYS * DAY), []);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [amountText, setAmountText] = useState("");
  const [frequency, setFrequency] = useState<Frequency>("monthly");
  const [startDate, setStartDate] = useState(() => new Date(Date.now() + 7 * DAY));
  const [showPicker, setShowPicker] = useState(false);
  const [membersText, setMembersText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const amount = Number(amountText.replace(/[^\d]/g, "")) || 0;
  const expectedMembers = Math.min(200, Number(membersText.replace(/[^\d]/g, "")) || 0);
  const nameError = touched && !name.trim() ? "Give your group a name" : null;
  const amountError = touched && amount <= 0 ? "Enter how much each member puts in" : null;
  const lastRound = expectedMembers > 0 ? addPeriods(startDate, frequency, expectedMembers - 1) : null;

  const onDateChange = (event: DateTimePickerEvent, value?: Date) => {
    if (Platform.OS === "android") setShowPicker(false);
    if (event.type === "set" && value) setStartDate(value);
  };

  const onSubmit = async () => {
    setTouched(true);
    setError(null);
    if (!name.trim() || amount <= 0) return;
    if (startDate < minDate) {
      setError(`Choose a first due date at least ${MIN_LEAD_DAYS} days away so members have time to join.`);
      return;
    }
    setSubmitting(true);
    try {
      const res = await createGroup({
        name: name.trim(),
        description: description.trim() || undefined,
        groupType: "low",
        contributionAmount: amount,
        frequency,
        startDate: startDate.toISOString(),
      });
      navigation.replace("GroupDetail", { groupId: String(res.group._id), groupName: res.group.name });
    } catch (e) {
      setError(extractApiMessage(e));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.paper }} edges={["top", "left", "right"]}>
      <StatusBar barStyle={scheme === "dark" ? "light-content" : "dark-content"} />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 6, paddingBottom: 36, gap: 18 }} keyboardShouldPersistTaps="handled">
          {/* Top bar */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, minHeight: 44 }}>
            <Pressable
              onPress={() => navigation.goBack()}
              accessibilityRole="button"
              accessibilityLabel="Back"
              style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: c.card, alignItems: "center", justifyContent: "center" }}
            >
              <ChevronLeft size={20} color={c.ink} strokeWidth={2.2} />
            </Pressable>
            <T variant="t-s" style={{ flex: 1, textAlign: "center" }} accessibilityRole="header">
              New group
            </T>
            <View style={{ width: 42 }} />
          </View>

          {!user?.basicKycCompleted ? (
            <Note>Add your details and bank account in Profile before creating a group. Members will pay you there on your turn.</Note>
          ) : null}

          <Input label="Group name" value={name} onChangeText={setName} placeholder="For example, shop owners on your street" error={nameError} maxLength={120} />
          <Input label="Description (optional)" value={description} onChangeText={setDescription} placeholder="Who the group is for" maxLength={500} />
          <Input
            label="Each member puts in"
            amount
            prefix={<T variant="amt-m" color="ink-3">₦</T>}
            keyboardType="number-pad"
            value={amount ? formatNaira(amount) : amountText}
            onChangeText={setAmountText}
            placeholder="0"
            error={amountError}
          />

          <View style={{ gap: 8 }}>
            <T variant="label" color="ink-2">
              How often
            </T>
            <Segmented
              label="How often"
              value={frequency}
              onChange={setFrequency}
              options={[
                { value: "daily", label: "Daily" },
                { value: "weekly", label: "Weekly" },
                { value: "monthly", label: "Monthly" },
              ]}
            />
          </View>

          <View style={{ flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
            <View style={{ flex: 1, gap: 8 }}>
              <T variant="label" color="ink-2">
                First payment due
              </T>
              <Pressable
                onPress={() => setShowPicker((v) => !v)}
                accessibilityRole="button"
                accessibilityLabel={`First payment due, ${longDate(startDate)}. Change date`}
                style={{ height: 54, borderRadius: 14, backgroundColor: c.card, boxShadow: `inset 0px 0px 0px 1.5px ${c.line}`, flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16 }}
              >
                <Calendar size={20} color={c["ink-3"]} />
                <T style={{ fontSize: 16 }}>{longDate(startDate)}</T>
              </Pressable>
            </View>
            <View style={{ width: 110 }}>
              <Input label="Members" keyboardType="number-pad" value={membersText} onChangeText={setMembersText} placeholder="0" maxLength={3} />
            </View>
          </View>
          {showPicker ? (
            <DateTimePicker
              value={startDate}
              mode="date"
              minimumDate={minDate}
              display={Platform.OS === "ios" ? "inline" : "default"}
              onChange={onDateChange}
              themeVariant={scheme}
            />
          ) : null}
          <T variant="xs" color="ink-3" style={{ marginTop: -8 }}>
            Members can join until 2 days before the first due date. The number of members is only used for the summary below.
          </T>

          {amount > 0 && expectedMembers > 1 && lastRound ? (
            <Adire radius={20} style={{ padding: 18, flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <View>
                <T variant="sm" color="sub">
                  Each member collects once
                </T>
                <Amount value={amount * (expectedMembers - 1)} size="l" color="white" style={{ marginTop: 6 }} />
              </View>
              <T variant="sm" color="sub" style={{ textAlign: "right" }}>
                {expectedMembers} rounds{"\n"}
                {monthYear(startDate)} to {monthYear(lastRound)}
              </T>
            </Adire>
          ) : null}

          <T variant="sm" color="ink-2">
            Members send each round's money straight to whoever is collecting. You confirm each payment. ContriPay never receives it.
          </T>

          {error ? (
            <T variant="sm" color="bad" accessibilityLiveRegion="polite">
              {error}
            </T>
          ) : null}

          <Button label="Create group and invite members" onPress={onSubmit} loading={submitting} block />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
