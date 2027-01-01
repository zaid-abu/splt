import type { JSX } from "react";
import { View, Text, ScrollView, Switch } from "react-native";
import { useRouter } from "expo-router";

import { MaterialScreen } from "@/shared/ui/material/MaterialScreen";
import { MaterialTopBar } from "@/shared/ui/material/MaterialTopBar";
import { MaterialSegment } from "@/shared/ui/material/MaterialSegment";
import { useMaterialColors } from "@/shared/ui/material/useMaterial";
import { useUIStore, type ThemePreference } from "@/shared/state/useUIStore";
import { CAPABILITIES } from "@/shared/config/capabilities";

export default function AppearanceScreen(): JSX.Element {
  const router = useRouter();
  const coral = useMaterialColors();
  const theme = useUIStore((s) => s.theme);
  const setTheme = useUIStore((s) => s.setTheme);
  const reduceMotion = useUIStore((s) => s.reduceMotion);
  const setReduceMotion = useUIStore((s) => s.setReduceMotion);

  const themeOptions = [
    { label: "System", value: "system" },
    { label: "Light", value: "light" },
    { label: "Dark", value: "dark" },
  ];

  return (
    <MaterialScreen scroll={false}>
      <MaterialTopBar title="Appearance" onBack={() => router.back()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40, gap: 20 }}
      >
        <View style={{ marginTop: 8 }}>
          <Text
            style={{
              fontFamily: "InstrumentSans_600SemiBold",
              fontSize: 16,
              color: coral.foreground,
            }}
          >
            Theme
          </Text>
          <Text
            style={{
              fontFamily: "InstrumentSans_400Regular",
              fontSize: 13,
              color: coral.muted,
              marginTop: 2,
            }}
          >
            Choose how Splt looks on this device
          </Text>
        </View>

        <MaterialSegment
          options={themeOptions}
          selected={theme}
          onSelect={(value) => setTheme(value as ThemePreference)}
        />

        {CAPABILITIES.reduceMotionPreference && (
          <View style={{ height: 1, backgroundColor: coral.border, opacity: 0.5 }} />
        )}

        {CAPABILITIES.reduceMotionPreference && (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: 52,
            }}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text
                style={{
                  fontFamily: "InstrumentSans_600SemiBold",
                  fontSize: 16,
                  color: coral.foreground,
                }}
              >
                Reduce motion
              </Text>
              <Text
                style={{
                  fontFamily: "InstrumentSans_400Regular",
                  fontSize: 13,
                  color: coral.muted,
                  marginTop: 2,
                }}
              >
                Disable page-turn and overlay slide animations
              </Text>
            </View>
            <Switch
              accessibilityLabel="Reduce motion"
              value={reduceMotion}
              onValueChange={setReduceMotion}
              trackColor={{ true: coral.accent }}
            />
          </View>
        )}
      </ScrollView>
    </MaterialScreen>
  );
}
