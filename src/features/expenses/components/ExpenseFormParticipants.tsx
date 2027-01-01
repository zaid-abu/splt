import React from "react";
import { View, TextInput, Pressable, Text, Switch } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Animated, { FadeInDown } from "react-native-reanimated";
import * as icons from "lucide-react-native";
import * as Haptics from "expo-haptics";
import { AppUserAvatar } from "@/shared/ui/primitives/MemberAvatar";
import { formatAmount } from "@/shared/ui/primitives/AmountDisplay";
import { SectionLabel, useUI } from "@/shared/ui";
import type { User, Group, SplitMethod } from "@/shared/model";

interface SelectionTabsProps {
  selectionTab: "friends" | "groups";
  setSelectionTab: (tab: "friends" | "groups") => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedFriendIds: string[];
  setSelectedFriendIds: (ids: string[] | ((prev: string[]) => string[])) => void;
  selectedGroupId: string;
  setSelectedGroupId: (id: string | ((prev: string) => string)) => void;
  filteredFriends: User[];
  filteredGroups: Group[];
  selectedFriends: User[];
  uniqueFriends: User[];
  groups: Group[];
}

export function ExpenseSelectionTabs({
  selectionTab,
  setSelectionTab,
  searchQuery,
  setSearchQuery,
  selectedFriendIds,
  setSelectedFriendIds,
  selectedGroupId,
  setSelectedGroupId,
  filteredFriends,
  filteredGroups,
  selectedFriends,
  uniqueFriends,
  groups,
}: SelectionTabsProps) {
  const { color, radius, space, shadow } = useUI();
  return (
    <Animated.View entering={FadeInDown.duration(300)}>
      <View style={{ marginBottom: 24 }}>
        <SectionLabel>Search</SectionLabel>
        <View
          style={{
            height: 52,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            borderRadius: radius.pill,
            borderWidth: 1,
            borderColor: color.border,
            backgroundColor: color.control,
            gap: 12,
          }}
        >
          <icons.Search size={18} color={color.muted} strokeWidth={1.8} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search friends or groups..."
            placeholderTextColor={color.muted}
            style={{
              flex: 1,
              fontFamily: "InstrumentSans_500Medium",
              color: color.text,
              fontSize: 16,
              padding: 0,
            }}
          />
          {searchQuery.length > 0 && (
            <Pressable accessibilityRole="button" onPress={() => setSearchQuery("")} hitSlop={8}>
              <icons.XCircle size={18} color={color.muted} strokeWidth={1.8} />
            </Pressable>
          )}
        </View>
      </View>

      <View style={{ marginBottom: 24 }}>
        <SectionLabel>Type</SectionLabel>
        <View
          style={{
            flexDirection: "row",
            backgroundColor: color.control,
            borderWidth: 1,
            borderColor: color.border,
            borderRadius: radius.pill,
            padding: 4,
            gap: 4,
          }}
        >
          {(["friends", "groups"] as const).map((tab) => {
            const active = selectionTab === tab;
            return (
              <Pressable
                key={tab}
                accessibilityRole="button"
                onPress={() => setSelectionTab(tab)}
                style={({ pressed }) => ({
                  flex: 1,
                  height: 40,
                  borderRadius: radius.pill,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: active ? color.text : "transparent",
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <Text
                  style={{
                    color: active ? color.textInverse : color.text,
                    fontSize: 14,
                    textTransform: "capitalize",
                    fontFamily: "InstrumentSans_600SemiBold",
                  }}
                >
                  {tab}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {selectedFriends.length > 0 && !selectedGroupId && (
        <View style={{ marginBottom: 24 }}>
          <SectionLabel>Selected friends</SectionLabel>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={{ flexDirection: "row", gap: 8, paddingRight: 24 }}>
              {selectedFriends.map((f) => (
                <Pressable
                  key={f.id}
                  accessibilityRole="button"
                  onPress={() => setSelectedFriendIds((prev) => prev.filter((id) => id !== f.id))}
                  style={({ pressed }) => ({
                    flexDirection: "row",
                    alignItems: "center",
                    height: 42,
                    paddingHorizontal: 14,
                    borderRadius: radius.pill,
                    borderWidth: 1,
                    borderColor: color.border,
                    backgroundColor: color.control,
                    gap: 8,
                    opacity: pressed ? 0.7 : 1,
                  })}
                >
                  <AppUserAvatar user={f} size="sm" />
                  <Text
                    style={{
                      fontSize: 14,
                      color: color.text,
                      fontFamily: "InstrumentSans_600SemiBold",
                    }}
                  >
                    {f.name.split(" ")[0]}
                  </Text>
                  <icons.X size={16} color={color.muted} strokeWidth={1.8} />
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>
      )}

      <View style={{ marginBottom: 24 }}>
        <SectionLabel>{selectionTab === "friends" ? "Friends" : "Groups"}</SectionLabel>

        {(selectionTab === "friends" && filteredFriends.length === 0) ||
        (selectionTab === "groups" && filteredGroups.length === 0) ? (
          <View
            style={{
              borderRadius: radius.lg,
              padding: 24,
              backgroundColor: color.surface,
              borderWidth: 1,
              borderColor: color.border,
            }}
          >
            <Text
              style={{
                color: color.muted,
                fontFamily: "InstrumentSans_500Medium",
                textAlign: "center",
              }}
            >
              No matching {selectionTab} found.
            </Text>
          </View>
        ) : (
          <View
            style={{
              borderRadius: radius.lg,
              padding: 0,
              backgroundColor: color.surface,
              borderWidth: 1,
              borderColor: color.border,
              overflow: "hidden",
            }}
          >
            {selectionTab === "friends" &&
              filteredFriends.map((f, idx) => {
                const isSelected = selectedFriendIds.includes(f.id);
                return (
                  <Pressable
                    accessibilityRole="button"
                    key={f.id}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setSelectedGroupId("");
                      setSelectedFriendIds((prev) =>
                        prev.includes(f.id) ? prev.filter((id) => id !== f.id) : [...prev, f.id]
                      );
                    }}
                    style={({ pressed }) => ({
                      flexDirection: "row",
                      alignItems: "center",
                      paddingVertical: 14,
                      paddingHorizontal: 16,
                      borderBottomWidth: idx < filteredFriends.length - 1 ? 1 : 0,
                      borderBottomColor: color.border,
                      backgroundColor: pressed ? "#FBF7F2" : "transparent",
                    })}
                  >
                    <AppUserAvatar user={f} size="md" />
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text
                        style={{
                          fontSize: 15,
                          color: color.text,
                          fontFamily: "InstrumentSans_600SemiBold",
                        }}
                      >
                        {f.name}
                      </Text>
                      <Text
                        style={{
                          fontSize: 13,
                          color: color.muted,
                          fontFamily: "InstrumentSans_500Medium",
                          marginTop: 2,
                        }}
                      >
                        Friend
                      </Text>
                    </View>
                    <View
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 999,
                        borderWidth: isSelected ? 0 : 1,
                        borderColor: color.border,
                        backgroundColor: isSelected ? color.brand : "transparent",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {isSelected && (
                        <icons.Check size={13} color={color.textInverse} strokeWidth={3} />
                      )}
                    </View>
                  </Pressable>
                );
              })}

            {selectionTab === "groups" &&
              filteredGroups.map((g, idx) => {
                const GroupIcon = (icons as any)[g.icon] || icons.Users;
                const isSelected = selectedGroupId === g.id;
                return (
                  <Pressable
                    accessibilityRole="button"
                    key={g.id}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setSelectedFriendIds([]);
                      setSelectedGroupId((prev) => (prev === g.id ? "" : g.id));
                    }}
                    style={({ pressed }) => ({
                      flexDirection: "row",
                      alignItems: "center",
                      paddingVertical: 14,
                      paddingHorizontal: 16,
                      borderBottomWidth: idx < filteredGroups.length - 1 ? 1 : 0,
                      borderBottomColor: color.border,
                      backgroundColor: pressed ? "#FBF7F2" : "transparent",
                    })}
                  >
                    <View
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        backgroundColor: color.control,
                        borderWidth: 1,
                        borderColor: color.border,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <GroupIcon size={18} color={color.text} strokeWidth={1.8} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text
                        style={{
                          fontSize: 15,
                          color: color.text,
                          fontFamily: "InstrumentSans_600SemiBold",
                        }}
                      >
                        {g.name}
                      </Text>
                      <Text
                        style={{
                          fontSize: 13,
                          color: color.muted,
                          fontFamily: "InstrumentSans_500Medium",
                          marginTop: 2,
                        }}
                      >
                        {g.members.length} members • {g.currency}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 999,
                        borderWidth: isSelected ? 0 : 1,
                        borderColor: color.border,
                        backgroundColor: isSelected ? color.brand : "transparent",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {isSelected && (
                        <icons.Check size={13} color={color.textInverse} strokeWidth={3} />
                      )}
                    </View>
                  </Pressable>
                );
              })}
          </View>
        )}
      </View>
    </Animated.View>
  );
}

interface ExpenseParticipantsProps {
  participants: User[];
  included: Record<string, boolean>;
  setIncluded: (
    val: Record<string, boolean> | ((prev: Record<string, boolean>) => Record<string, boolean>)
  ) => void;
  splitMethod: SplitMethod;
  parsedAmount: number;
  remainingCustom: number;
  remainingPercent: number;
  expenseCurrency: string;
  equalShare: number;
  customAmounts: Record<string, string>;
  setCustomAmounts: (
    val: Record<string, string> | ((prev: Record<string, string>) => Record<string, string>)
  ) => void;
  customPercentages: Record<string, string>;
  setCustomPercentages: (
    val: Record<string, string> | ((prev: Record<string, string>) => Record<string, string>)
  ) => void;
  currentUserId: string;
}

export function ExpenseFormParticipants({
  participants,
  included,
  setIncluded,
  splitMethod,
  parsedAmount,
  remainingCustom,
  remainingPercent,
  expenseCurrency,
  equalShare,
  customAmounts,
  setCustomAmounts,
  customPercentages,
  setCustomPercentages,
  currentUserId,
}: ExpenseParticipantsProps) {
  const { color, radius, space, shadow } = useUI();
  return (
    <View style={{ marginBottom: 32 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <Text
          style={{
            fontSize: 11,
            letterSpacing: 1.2,
            color: color.muted,
            fontFamily: "InstrumentSans_600SemiBold",
            textTransform: "uppercase",
          }}
        >
          Participants
        </Text>

        {splitMethod === "custom" && parsedAmount > 0 && (
          <Text
            style={{
              fontSize: 12,
              fontFamily: "InstrumentSans_600SemiBold",
              color: remainingCustom === 0 ? color.success : color.danger,
            }}
          >
            Remaining: {formatAmount(remainingCustom, expenseCurrency)}
          </Text>
        )}
        {splitMethod === "percentage" && parsedAmount > 0 && (
          <Text
            style={{
              fontSize: 12,
              fontFamily: "InstrumentSans_600SemiBold",
              color: remainingPercent === 0 ? color.success : color.danger,
            }}
          >
            Remaining: {remainingPercent.toFixed(1)}%
          </Text>
        )}
      </View>

      <View
        style={{
          borderRadius: radius.lg,
          padding: 0,
          backgroundColor: color.surface,
          borderWidth: 1,
          borderColor: color.border,
          overflow: "hidden",
        }}
      >
        {participants.map((u, idx) => {
          const isIncluded = included[u.id] ?? true;
          return (
            <View
              key={u.id}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 14,
                paddingHorizontal: 16,
                borderBottomWidth: idx < participants.length - 1 ? 1 : 0,
                borderBottomColor: color.border,
                opacity: isIncluded ? 1 : 0.5,
              }}
            >
              <Switch
                value={isIncluded}
                onValueChange={(v) => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setIncluded((prev) => ({ ...prev, [u.id]: v }));
                }}
                style={{ marginRight: 16 }}
              />

              <AppUserAvatar user={u} size="sm" />

              <Text
                style={{
                  flex: 1,
                  marginLeft: 12,
                  fontSize: 15,
                  color: color.text,
                  fontFamily: "InstrumentSans_600SemiBold",
                }}
              >
                {u.id === currentUserId ? "You" : u.name}
              </Text>

              {splitMethod === "equal" && isIncluded && parsedAmount > 0 && (
                <View
                  style={{
                    backgroundColor: color.control,
                    borderWidth: 1,
                    borderColor: color.border,
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: radius.pill,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      color: color.text,
                      fontFamily: "InstrumentSans_600SemiBold",
                    }}
                  >
                    {formatAmount(equalShare, expenseCurrency)}
                  </Text>
                </View>
              )}

              {splitMethod === "custom" && isIncluded && (
                <View style={{ width: 100 }}>
                  <TextInput
                    placeholder="0.00"
                    placeholderTextColor={color.muted}
                    value={customAmounts[u.id] ?? ""}
                    onChangeText={(v) => setCustomAmounts((prev) => ({ ...prev, [u.id]: v }))}
                    keyboardType="decimal-pad"
                    style={{
                      backgroundColor: color.control,
                      height: 42,
                      borderRadius: 12,
                      paddingHorizontal: 12,
                      borderWidth: 1,
                      borderColor: color.border,
                      fontSize: 15,
                      color: color.text,
                      fontFamily: "InstrumentSans_600SemiBold",
                      textAlign: "right",
                    }}
                  />
                </View>
              )}

              {splitMethod === "percentage" && isIncluded && (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <View style={{ width: 70 }}>
                    <TextInput
                      placeholder="0"
                      placeholderTextColor={color.muted}
                      value={customPercentages[u.id] ?? ""}
                      onChangeText={(v) => setCustomPercentages((prev) => ({ ...prev, [u.id]: v }))}
                      keyboardType="decimal-pad"
                      style={{
                        backgroundColor: color.control,
                        height: 42,
                        borderRadius: 12,
                        paddingHorizontal: 12,
                        borderWidth: 1,
                        borderColor: color.border,
                        fontSize: 15,
                        color: color.text,
                        fontFamily: "InstrumentSans_600SemiBold",
                        textAlign: "right",
                      }}
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 14,
                      color: color.muted,
                      fontFamily: "InstrumentSans_600SemiBold",
                    }}
                  >
                    %
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
