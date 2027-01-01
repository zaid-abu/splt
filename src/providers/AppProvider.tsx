import React, { useEffect } from "react";
import type { JSX, ReactNode } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Appearance, Platform } from "react-native";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { QueryClientProvider } from "@tanstack/react-query";

import { AuthProvider } from "@/shared/state/AuthContext";
import { AuthLifecycleGuard } from "@/features/auth/components/AuthLifecycleGuard";
import { useUIStore } from "@/shared/state/useUIStore";
import { queryClient } from "@/lib/queryClient";
import { GlobalQueryToast } from "@/shared/ui/feedback/GlobalQueryToast";
import { ToastProvider } from "@/providers/ToastProvider";

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps): JSX.Element {
  const isDarkMode = useUIStore((s) => s.isDarkMode);
  const fetchExchangeRates = useUIStore((s) => s.fetchExchangeRates);

  useEffect(() => {
    if (Platform.OS !== "web") {
      Appearance.setColorScheme(isDarkMode ? "dark" : "light");
    }
  }, [isDarkMode]);

  useEffect(() => {
    fetchExchangeRates();
  }, [fetchExchangeRates]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ToastProvider>
            <GlobalQueryToast />
            <BottomSheetModalProvider>
              <AuthProvider>
                <AuthLifecycleGuard>{children}</AuthLifecycleGuard>
              </AuthProvider>
            </BottomSheetModalProvider>
          </ToastProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
