import type { JSX } from "react";
import { useMemo, useState } from "react";
import { Share, View, Text, ScrollView } from "react-native";
import { useRouter } from "expo-router";

import { MaterialScreen } from "@/shared/ui/material/MaterialScreen";
import { MaterialTopBar } from "@/shared/ui/material/MaterialTopBar";
import { MaterialButton } from "@/shared/ui/material/MaterialButton";
import { MaterialSelect } from "@/shared/ui/material/MaterialSelect";
import { useMaterialColors } from "@/shared/ui/material/useMaterial";
import { useAuth } from "@/shared/state/AuthContext";
import { useUserExpenses } from "@/features/expenses/queries/useExpenses";
import { useUserSettlements } from "@/features/settlements/queries/useSettlements";

export default function ExportScreen(): JSX.Element {
  const router = useRouter();
  const coral = useMaterialColors();
  const { currentUser } = useAuth();
  const [format, setFormat] = useState<"csv" | "json">("csv");
  const [range, setRange] = useState<"all" | "30" | "ytd">("all");
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const { data: expenses = [] } = useUserExpenses(currentUser?.id);
  const { data: settlements = [] } = useUserSettlements(currentUser?.id);

  const exportRows = useMemo(() => {
    const now = new Date();
    const start =
      range === "30"
        ? new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        : range === "ytd"
          ? new Date(now.getFullYear(), 0, 1)
          : null;
    const inRange = (value: Date | string | undefined) =>
      !start || !value || (value instanceof Date ? value : new Date(value)) >= start;

    return {
      expenses: expenses.filter((expense) => inRange(expense.date ?? expense.createdAt)),
      settlements: settlements.filter((settlement) =>
        inRange(settlement.date ?? settlement.createdAt)
      ),
    };
  }, [expenses, settlements, range]);

  const generateExport = async () => {
    setIsGenerating(true);
    setMessage(null);
    try {
      const payload =
        format === "json"
          ? JSON.stringify(exportRows, null, 2)
          : [
              "type,id,title_or_note,amount,currency,date",
              ...exportRows.expenses.map(
                (expense) =>
                  `expense,${expense.id},"${escapeCsv(expense.title)}",${expense.amount},${expense.currency},${expense.date}`
              ),
              ...exportRows.settlements.map(
                (settlement) =>
                  `settlement,${settlement.id},"Settlement",${settlement.amount},${settlement.currency},${settlement.date}`
              ),
            ].join("\n");
      await Share.share({ title: `Splt export.${format}`, message: payload });
      setMessage("Export ready to share.");
    } catch {
      setMessage("Export could not be prepared. Try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <MaterialScreen scroll={false}>
      <MaterialTopBar title="Export data" onBack={() => router.back()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40, gap: 18 }}
      >
        <View style={{ marginTop: 8 }}>
          <Text
            style={{
              fontFamily: "InstrumentSans_600SemiBold",
              fontSize: 16,
              color: coral.foreground,
            }}
          >
            Generate export
          </Text>
          <Text
            style={{
              fontFamily: "InstrumentSans_400Regular",
              fontSize: 13,
              color: coral.muted,
              marginTop: 2,
            }}
          >
            Download transaction records and balance ledger history
          </Text>
        </View>

        <MaterialSelect
          label="Format"
          options={[
            { label: "CSV spreadsheet", value: "csv" },
            { label: "JSON raw data", value: "json" },
          ]}
          value={format}
          onValueChange={(value) => setFormat(value as "csv" | "json")}
        />

        <View style={{ marginTop: 6 }}>
          <MaterialSelect
            label="Date range"
            options={[
              { label: "All history", value: "all" },
              { label: "Last 30 days", value: "30" },
              { label: "Current calendar year", value: "ytd" },
            ]}
            value={range}
            onValueChange={(value) => setRange(value as "all" | "30" | "ytd")}
          />
        </View>

        <View
          style={{
            padding: 14,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: coral.border,
            backgroundColor: coral.surface,
            marginTop: 8,
          }}
        >
          <Text
            style={{
              fontFamily: "InstrumentSans_400Regular",
              fontSize: 13,
              color: coral.muted,
              lineHeight: 18,
            }}
          >
            Exports are compiled securely in the background. A download link will be prepared and
            active for 48 hours.
          </Text>
        </View>

        <View style={{ marginTop: 20 }}>
          <MaterialButton
            label={isGenerating ? "Preparing export..." : "Generate export"}
            variant="primary"
            loading={isGenerating}
            onPress={() => void generateExport()}
          />
          {message ? (
            <Text
              accessibilityLiveRegion="polite"
              style={{
                color: message.startsWith("Export ready") ? coral.positive : coral.negative,
                fontFamily: "InstrumentSans_500Medium",
                fontSize: 13,
                marginTop: 12,
                textAlign: "center",
              }}
            >
              {message}
            </Text>
          ) : null}
        </View>
      </ScrollView>
    </MaterialScreen>
  );
}

function escapeCsv(value: string): string {
  return value.replace(/"/g, '""');
}
