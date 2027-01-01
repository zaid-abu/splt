import type { JSX } from "react";
import { View, Text, ActivityIndicator, RefreshControl } from "react-native";
import { FlashList } from "@shopify/flash-list";
import { useGroupsList } from "@/features/groups/hooks/useGroupsList";
import { formatAmount } from "@/shared/ui/primitives/AmountDisplay";
import { GroupIconBadge } from "@/shared/ui/primitives/GroupIconBadge";
import {
  MaterialScreen,
  MaterialTopBar,
  LargeTitle,
  MoneyRow,
  MaterialSearchField,
  ContextBar,
} from "@/shared/ui/material";
import { useUI } from "@/shared/ui";

export default function GroupsScreen(): JSX.Element {
  const { color } = useUI();
  const {
    activeGroups,
    filtered,
    search,
    setSearch,
    isLoading,
    preferredCurrencyCode,
    handleGroupPress,
    onRefresh,
    refreshing,
  } = useGroupsList();

  if (isLoading && activeGroups.length === 0) {
    return (
      <MaterialScreen scroll={false}>
        <MaterialTopBar title="Groups" />
        <ContextBar title="Groups" backTo={{ label: "Home", route: "/home" }} />
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color={color.muted} />
        </View>
      </MaterialScreen>
    );
  }

  return (
    <MaterialScreen scroll={false}>
      <MaterialTopBar title="Groups" />
      <ContextBar title="Groups" backTo={{ label: "Home", route: "/home" }} />
      <LargeTitle>Groups</LargeTitle>

      <MaterialSearchField
        value={search}
        onChangeText={setSearch}
        placeholder="Search groups..."
        style={{ marginBottom: 16 }}
      />

      <FlashList
        style={{ flex: 1 }}
        data={filtered}
        keyExtractor={({ group }) => group.id}
        contentContainerStyle={{ paddingBottom: 32 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => void onRefresh()} />
        }
        ListEmptyComponent={
          <View style={{ alignItems: "center", justifyContent: "center", minHeight: 200 }}>
            <Text
              style={{ fontFamily: "InstrumentSans_400Regular", fontSize: 15, color: color.muted }}
            >
              {search ? "No groups match your search" : "No groups yet"}
            </Text>
          </View>
        }
        renderItem={({ item: { group, netBalance } }) => {
          const balanceCopy =
            netBalance > 0
              ? `You're owed ${formatAmount(netBalance, preferredCurrencyCode)}`
              : netBalance < 0
                ? `You owe ${formatAmount(Math.abs(netBalance), preferredCurrencyCode)}`
                : "Settled";

          return (
            <MoneyRow
              key={group.id}
              avatar={<GroupIconBadge group={group} size="sm" />}
              title={group.name}
              subtitle={`${group.members.length} people · ${balanceCopy}`}
              amount=""
              onPress={() => handleGroupPress(group.id)}
            />
          );
        }}
      />
    </MaterialScreen>
  );
}
