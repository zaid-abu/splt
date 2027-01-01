import type { ComponentType, JSX } from "react";
import { useEffect } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { useSegments } from "expo-router";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import * as Haptics from "expo-haptics";
import { CirclePlus, Clock3, Home, Menu, Orbit } from "lucide-react-native";

import { SHELL_TABS, type ShellTabKey } from "@/features/navigation/shell";
import { useReducedMotion } from "@/shared/lib/useReducedMotion";
import { useMaterialTheme } from "../theme/useMaterialTheme";

type DockIcon = ComponentType<{
  size?: number;
  color?: string;
  strokeWidth?: number;
}>;

const ICONS: Record<ShellTabKey, DockIcon> = {
  home: Home,
  circles: Orbit,
  activity: Clock3,
  more: Menu,
};

function TabButton({
  route,
  tab,
  index,
  state,
  descriptors,
  navigation,
  reducedMotion,
  theme,
}: {
  route: any;
  tab: (typeof SHELL_TABS)[number];
  index: number;
  state: any;
  descriptors: any;
  navigation: any;
  reducedMotion: boolean;
  theme: ReturnType<typeof useMaterialTheme>;
}) {
  const focused = state.index === index;
  const options = descriptors[route.key]?.options;
  const Icon = ICONS[tab.key];
  const indicatorScale = useSharedValue(focused ? 1 : 0.7);
  const iconScale = useSharedValue(focused ? 1 : 0.92);

  useEffect(() => {
    const animation = reducedMotion ? withTiming : withSpring;
    indicatorScale.value = animation(focused ? 1 : 0.7, {
      duration: theme.motion.fast,
      ...theme.motion.spring,
    } as never);
    iconScale.value = animation(focused ? 1 : 0.92, {
      duration: theme.motion.fast,
      ...theme.motion.spring,
    } as never);
  }, [focused, indicatorScale, iconScale, reducedMotion, theme.motion]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: indicatorScale.value }, { scaleY: indicatorScale.value }],
  }));
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={options?.tabBarAccessibilityLabel ?? tab.label}
      accessibilityState={{ selected: focused }}
      onPress={() => {
        const event = navigation.emit({
          type: "tabPress",
          target: route.key,
          canPreventDefault: true,
        });
        if (!focused && !event.defaultPrevented) {
          void Haptics.selectionAsync();
          navigation.navigate(route.name, route.params);
        }
      }}
      onLongPress={() => navigation.emit({ type: "tabLongPress", target: route.key })}
      style={({ pressed }) => ({
        flex: 1,
        minWidth: 64,
        minHeight: 64,
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Animated.View
        style={[
          {
            width: 64,
            height: 32,
            borderRadius: theme.shapes.full,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: focused ? theme.colors.secondaryContainer : "transparent",
          },
          indicatorStyle,
        ]}
      >
        <Animated.View style={iconStyle}>
          <Icon
            size={22}
            color={focused ? theme.colors.onSecondaryContainer : theme.colors.onSurfaceVariant}
            strokeWidth={focused ? 2.4 : 1.9}
          />
        </Animated.View>
      </Animated.View>
      <Text
        numberOfLines={1}
        maxFontSizeMultiplier={1.15}
        style={{
          color: focused ? theme.colors.onSurface : theme.colors.onSurfaceVariant,
          fontFamily: theme.typography.labelMedium.fontFamily,
          fontSize: theme.typography.labelMedium.fontSize,
          fontWeight: theme.typography.labelMedium.fontWeight,
          letterSpacing: theme.typography.labelMedium.letterSpacing,
          lineHeight: theme.typography.labelMedium.lineHeight,
        }}
      >
        {tab.label}
      </Text>
    </Pressable>
  );
}

export type MaterialNavigationBarProps = BottomTabBarProps & {
  onAddPress: () => void;
};

export function MaterialNavigationBar({
  state,
  descriptors,
  navigation,
  insets,
  onAddPress,
}: MaterialNavigationBarProps): JSX.Element | null {
  const theme = useMaterialTheme();
  const reducedMotion = useReducedMotion();
  const segments = useSegments() as string[];
  const activeTab = SHELL_TABS.find((tab) => segments.includes(tab.routeName));
  const activeLeaf = segments[segments.length - 1];

  if (activeTab && activeLeaf && activeLeaf !== activeTab.key) return null;

  const tabButtons = state.routes.flatMap((route: any, index: number) => {
    const tab = SHELL_TABS.find((item) => item.routeName === route.name);
    if (!tab) return [];
    return (
      <TabButton
        key={route.key}
        route={route}
        tab={tab}
        index={index}
        state={state}
        descriptors={descriptors}
        navigation={navigation}
        reducedMotion={reducedMotion}
        theme={theme}
      />
    );
  });

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        right: 0,
        bottom: Math.max(insets.bottom, 12),
        left: 0,
        alignItems: "center",
        paddingHorizontal: 16,
      }}
    >
      <View
        accessibilityRole="tablist"
        style={{
          minHeight: 80,
          width: "100%",
          maxWidth: 520,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-around",
          paddingHorizontal: 6,
          borderRadius: theme.shapes.extraLarge,
          borderWidth: 1,
          borderColor: theme.colors.outlineVariant,
          backgroundColor: theme.colors.surfaceContainer,
          shadowColor: theme.colors.scrim,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.18,
          shadowRadius: 16,
          elevation: Platform.OS === "android" ? 8 : 0,
        }}
      >
        {tabButtons[0]}
        {tabButtons[1]}
        <View style={{ width: 72, alignItems: "center" }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add expense"
            onPress={() => {
              void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              onAddPress();
            }}
            style={({ pressed }) => ({
              width: 56,
              height: 56,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: theme.shapes.full,
              backgroundColor: theme.colors.primary,
              transform: [{ translateY: -12 }, { scale: pressed ? 0.96 : 1 }],
              shadowColor: theme.colors.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.28,
              shadowRadius: 8,
              elevation: Platform.OS === "android" ? 6 : 0,
            })}
          >
            <CirclePlus size={26} color={theme.colors.onPrimary} strokeWidth={2.2} />
          </Pressable>
        </View>
        {tabButtons[2]}
        {tabButtons[3]}
      </View>
    </View>
  );
}
