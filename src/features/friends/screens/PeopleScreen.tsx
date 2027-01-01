import type { JSX } from "react";
import { useCallback } from "react";
import { View, Text, ActivityIndicator, RefreshControl } from "react-native";
import Animated from "react-native-reanimated";
import { FlashList } from "@shopify/flash-list";
import { useRouter } from "expo-router";

import { useFriendsList, type DisplayItem } from "@/features/friends/hooks/useFriendsList";
import { formatAmount } from "@/shared/ui/primitives/AmountDisplay";
import { AppUserAvatar } from "@/shared/ui/primitives/MemberAvatar";
import {
  MaterialScreen,
  MaterialTopBar,
  LargeTitle,
  Eyebrow,
  MoneyRow,
  MaterialSearchField,
  MaterialButton,
  ContextBar,
} from "@/shared/ui/material";
import { useUI } from "@/shared/ui";

function LoadingState() {
  const { color } = useUI();
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <ActivityIndicator size="large" color={color.muted} />
    </View>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  const { color } = useUI();
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 16 }}>
      <Text
        style={{
          fontFamily: "InstrumentSans_600SemiBold",
          fontSize: 18,
          color: color.text,
        }}
      >
        Something went wrong
      </Text>
      <MaterialButton label="Try again" variant="secondary" onPress={onRetry} />
    </View>
  );
}

function formatSignedAmount(amount: number, currencyCode: string): string {
  if (amount > 0) return `+${formatAmount(amount, currencyCode)}`;
  return formatAmount(amount, currencyCode);
}

export default function PeopleScreen(): JSX.Element {
  const router = useRouter();
  const { color } = useUI();

  const {
    isLoading,
    isError,
    refetchAll,
    displayRows,
    refreshing,
    search,
    setSearch,
    onRefresh,
    handlePrimaryFriendAction,
    preferredCurrency,
  } = useFriendsList();

  const currencyCode = preferredCurrency.code;

  const renderItem = useCallback(
    ({ item }: { item: DisplayItem }) => {
      if (item.kind === "section") {
        return null;
      }

      const { friend, balance, recentExpense } = item.item;
      const isPositive = balance > 0;
      const isNegative = balance < 0;
      const subtitle = recentExpense ? recentExpense.title : balance === 0 ? "All settled" : "";

      return (
        <Animated.View>
          <MoneyRow
            avatar={<AppUserAvatar user={friend} size="sm" />}
            title={friend.name}
            subtitle={subtitle}
            amount={
              isPositive
                ? formatSignedAmount(balance, currencyCode)
                : isNegative
                  ? formatAmount(balance, currencyCode)
                  : "$0"
            }
            amountTone={isPositive ? "positive" : isNegative ? "negative" : "neutral"}
            onPress={() => {
              handlePrimaryFriendAction(item.item);
            }}
          />
        </Animated.View>
      );
    },
    [currencyCode, handlePrimaryFriendAction]
  );

  if (isError) {
    return (
      <MaterialScreen scroll={false}>
        <ErrorState onRetry={refetchAll} />
      </MaterialScreen>
    );
  }

  if (isLoading) {
    return (
      <MaterialScreen scroll={false}>
        <LoadingState />
      </MaterialScreen>
    );
  }

  return (
    <MaterialScreen scroll={false}>
      <MaterialTopBar
        title="Friends"
        onBack={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace("/home");
          }
        }}
      />
      <ContextBar title="People" backTo={{ label: "Home", route: "/home" }} />

      <LargeTitle>People</LargeTitle>

      <MaterialSearchField
        value={search}
        onChangeText={setSearch}
        onClear={() => setSearch("")}
        placeholder="Search by name or email"
      />

      <FlashList
        style={{ flex: 1 }}
        data={displayRows}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 32 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => void onRefresh()} />
        }
        ListHeaderComponent={<Eyebrow>Balances</Eyebrow>}
        ListFooterComponent={
          <View style={{ marginTop: 18 }}>
            <MaterialButton
              label="Invite a friend"
              variant="secondary"
              onPress={() => {
                router.push("/friend/new");
              }}
            />
          </View>
        }
        renderItem={renderItem}
      />
    </MaterialScreen>
  );
}
