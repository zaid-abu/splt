import { Stack } from "expo-router";
import type { JSX } from "react";
import { useUIStore } from "@/shared/state/useUIStore";
import { MATERIAL_ADAPTER_COLORS } from "@/shared/ui/material/theme";

export default function AuthLayout(): JSX.Element {
  const isDarkMode = useUIStore((s) => s.isDarkMode);
  const backgroundColor = isDarkMode
    ? MATERIAL_ADAPTER_COLORS.dark.bg
    : MATERIAL_ADAPTER_COLORS.light.bg;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: { backgroundColor },
      }}
    >
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="reset-password" />
    </Stack>
  );
}
