import type { JSX } from "react";
import { View, Text, ScrollView, TextInput, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Haptics from "expo-haptics";

import { MaterialScreen } from "@/shared/ui/material/MaterialScreen";
import { MaterialTopBar } from "@/shared/ui/material/MaterialTopBar";
import { MaterialField } from "@/shared/ui/material/MaterialField";
import { MaterialButton } from "@/shared/ui/material/MaterialButton";
import { BalanceHero } from "@/shared/ui/material/BalanceHero";
import { useMaterialColors } from "@/shared/ui/material/useMaterial";
import { useUI } from "@/shared/ui";

export default function ScheduleReviewScreen(): JSX.Element {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const coral = useMaterialColors();
  const { color } = useUI();

  // Simple mock review UI matching standard Material components
  const handlePost = () => {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  return (
    <MaterialScreen scroll={false}>
      <MaterialTopBar title="Scheduled review" onBack={() => router.back()} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View style={{ marginBottom: 24 }}>
          <BalanceHero label="Needs review - due Monday" value="$96.40" />
        </View>

        <MaterialField
          label="Final amount"
          value="96.40"
          keyboardType="decimal-pad"
          onChangeText={() => {}}
        />

        <View style={{ marginTop: 18 }}>
          <MaterialField label="Paid by" value="You" editable={false} />
        </View>

        <View style={{ marginTop: 18 }}>
          <MaterialField label="Split method" value="Equal (4 shares)" editable={false} />
        </View>

        <View style={{ marginTop: 18 }}>
          <MaterialField label="Category and date" value="Bills · July 20, 2026" editable={false} />
        </View>

        <View style={{ marginTop: 18 }}>
          <MaterialField label="Next occurrence" value="August 20, 2026" editable={false} />
        </View>

        <View
          style={{
            marginTop: 24,
            padding: 14,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: coral.border,
            backgroundColor: coral.surface,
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
            Posting this occurrence does not change the next scheduled date.
          </Text>
        </View>

        <View style={{ marginTop: 28 }}>
          <MaterialButton label="Post expense - $96.40" variant="primary" onPress={handlePost} />
        </View>
      </ScrollView>
    </MaterialScreen>
  );
}
