import { Children, isValidElement } from "react";
import type { ReactNode } from "react";
import { View, ScrollView, Platform } from "react-native";
import { useSegments } from "expo-router";
import type { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMaterialColors } from "./useMaterial";
import { StatusBar } from "expo-status-bar";
import { useUIStore } from "@/shared/state/useUIStore";
import { MaterialTopBar } from "./MaterialTopBar";
import { SHELL_TABS } from "@/features/navigation/shell";

type MaterialScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  commandButton?: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function MaterialScreen({
  children,
  scroll = true,
  commandButton,
  contentContainerStyle,
}: MaterialScreenProps) {
  const insets = useSafeAreaInsets();
  const isDark = useUIStore((s) => s.isDarkMode);
  const coral = useMaterialColors();
  const isIOS = Platform.OS === "ios";
  const segments = useSegments() as string[];

  const gutter = isIOS ? 22 : 20;
  const activeTab = SHELL_TABS.find((tab) => segments.includes(tab.routeName));
  const activeLeaf = segments[segments.length - 1];
  const isShellRoot = Boolean(activeTab && activeLeaf === activeTab.key);
  const bottomClearance = isShellRoot
    ? Math.max(insets.bottom, 16) + 104
    : Math.max(insets.bottom, 16);
  const childArray = Children.toArray(children);
  const hasTopBar =
    childArray.length > 0 && isValidElement(childArray[0]) && childArray[0].type === MaterialTopBar;
  const topBar = hasTopBar ? childArray[0] : null;
  const bodyChildren = hasTopBar ? childArray.slice(1) : childArray;
  const topBarHeight = hasTopBar ? insets.top + (isIOS ? 62 : 64) : 0;
  const headerContentGap = hasTopBar ? 12 : 0;

  const content = scroll ? (
    <ScrollView
      contentContainerStyle={[
        {
          paddingTop: hasTopBar ? topBarHeight + headerContentGap : insets.top,
          paddingHorizontal: gutter,
          paddingBottom: bottomClearance,
        },
        contentContainerStyle,
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {bodyChildren}
    </ScrollView>
  ) : (
    <View
      style={[
        {
          flex: 1,
          paddingTop: hasTopBar ? topBarHeight + headerContentGap : insets.top,
          paddingHorizontal: gutter,
          paddingBottom: bottomClearance,
        },
        contentContainerStyle,
      ]}
    >
      {bodyChildren}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: coral.bg }}>
      <StatusBar style={isDark ? "light" : "dark"} />
      {content}
      {topBar ? (
        <View
          pointerEvents="box-none"
          style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 20 }}
        >
          {topBar}
        </View>
      ) : null}
      {commandButton}
    </View>
  );
}
