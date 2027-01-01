import type { JSX } from "react";
import { View, Text, ScrollView } from "react-native";
import { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";

import { MaterialScreen } from "@/shared/ui/material/MaterialScreen";
import { MaterialTopBar } from "@/shared/ui/material/MaterialTopBar";
import { MaterialSegment } from "@/shared/ui/material/MaterialSegment";
import { BalanceHero } from "@/shared/ui/material/BalanceHero";
import { useMaterialColors } from "@/shared/ui/material/useMaterial";

export default function ExpenseListScreen(): JSX.Element {
  const router = useRouter();
  const coral = useMaterialColors();
  const { category = "Expenses" } = useLocalSearchParams<{ category: string }>();
  const [displayMode, setDisplayMode] = useState<"share" | "total">("share");

  return (
    <MaterialScreen scroll={false}>
      <MaterialTopBar title="Filtered expenses" onBack={() => router.back()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40, gap: 20 }}
      >
        <MaterialSegment
          options={[
            { label: "Your share", value: "share" },
            { label: "Total value", value: "total" },
          ]}
          selected={displayMode}
          onSelect={(value) => setDisplayMode(value as "share" | "total")}
        />

        <BalanceHero label={category} value="$0.00" />

        <View style={{ alignItems: "center", paddingVertical: 40 }}>
          <Text
            style={{ fontFamily: "InstrumentSans_400Regular", fontSize: 15, color: coral.muted }}
          >
            No expenses found for this category.
          </Text>
        </View>
      </ScrollView>
    </MaterialScreen>
  );
}
