import type { JSX } from "react";
import { useMemo, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { FlashList } from "@shopify/flash-list";
import { useLocalSearchParams, useRouter } from "expo-router";

import { useUserExpenses } from "@/features/expenses/queries/useExpenses";
import { EXPENSE_CATEGORIES } from "@/shared/model";
import { useAuth } from "@/shared/state/AuthContext";
import { getCurrencyScale } from "@/features/money/currency";
import { formatAmount } from "@/shared/ui/primitives/AmountDisplay";
import {
  BalanceHero,
  MaterialButton,
  MaterialScreen,
  MaterialTopBar,
  MoneyRow,
  MaterialSegment,
} from "@/shared/ui/material";
import { useMaterialColors } from "@/shared/ui/material/useMaterial";

export default function ExpenseListScreen(): JSX.Element {
  const router = useRouter();
  const colors = useMaterialColors();
  const { currentUser } = useAuth();
  const { category = "Expenses" } = useLocalSearchParams<{ category: string }>();
  const [displayMode, setDisplayMode] = useState<"share" | "total">("share");
  const { data: expenses = [], isLoading, isError, refetch } = useUserExpenses(currentUser?.id);

  const categoryKey = useMemo(
    () =>
      EXPENSE_CATEGORIES.find(
        (item) => item.key === category || item.label.toLowerCase() === category.toLowerCase()
      )?.key,
    [category]
  );
  const filteredExpenses = useMemo(
    () => (categoryKey ? expenses.filter((expense) => expense.category === categoryKey) : expenses),
    [categoryKey, expenses]
  );
  const totalMinor = filteredExpenses.reduce((sum, expense) => {
    if (displayMode === "total") return sum + expense.amountMinor;
    const ownSplit = expense.splits.find((split) => split.userId === currentUser?.id);
    return sum + (ownSplit?.amountMinor ?? 0);
  }, 0);
  const currency = filteredExpenses[0]?.currency ?? currentUser?.defaultCurrency ?? "USD";

  return (
    <MaterialScreen scroll={false}>
      <MaterialTopBar title="Expenses" onBack={() => router.back()} />
      <FlashList
        style={{ flex: 1 }}
        data={filteredExpenses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        ListHeaderComponent={
          <View style={{ gap: 20, paddingBottom: 20 }}>
            <MaterialSegment
              options={[
                { label: "Your share", value: "share" },
                { label: "Total value", value: "total" },
              ]}
              selected={displayMode}
              onSelect={(value) => setDisplayMode(value as "share" | "total")}
            />
            <BalanceHero
              label={category}
              value={formatAmount(totalMinor / 10 ** getCurrencyScale(currency), currency)}
            />
          </View>
        }
        ListEmptyComponent={
          <View style={{ alignItems: "center", paddingVertical: 40, gap: 12 }}>
            {isLoading ? (
              <ActivityIndicator color={colors.foreground} accessibilityLabel="Loading expenses" />
            ) : isError ? (
              <>
                <Text style={{ color: colors.muted }}>Could not load expenses.</Text>
                <MaterialButton
                  label="Try again"
                  variant="secondary"
                  onPress={() => void refetch()}
                />
              </>
            ) : (
              <Text style={{ color: colors.muted }}>No expenses found for this category.</Text>
            )}
          </View>
        }
        renderItem={({ item }) => {
          const amountMinor =
            displayMode === "total"
              ? item.amountMinor
              : (item.splits.find((split) => split.userId === currentUser?.id)?.amountMinor ?? 0);
          return (
            <MoneyRow
              title={item.title}
              subtitle={item.paidBy === currentUser?.id ? "Paid by you" : item.paidByUser.name}
              amount={formatAmount(
                amountMinor / 10 ** getCurrencyScale(item.currency),
                item.currency
              )}
              amountTone="neutral"
              onPress={() => router.push(`/expense/${item.id}`)}
            />
          );
        }}
      />
    </MaterialScreen>
  );
}
