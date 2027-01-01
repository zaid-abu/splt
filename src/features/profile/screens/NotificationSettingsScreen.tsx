import type { JSX } from "react";
import { View, Text, ScrollView, Switch } from "react-native";
import { useRouter } from "expo-router";

import { MaterialScreen } from "@/shared/ui/material/MaterialScreen";
import { MaterialTopBar } from "@/shared/ui/material/MaterialTopBar";
import { useMaterialColors } from "@/shared/ui/material/useMaterial";
import { useUIStore } from "@/shared/state/useUIStore";

export default function NotificationSettingsScreen(): JSX.Element {
  const router = useRouter();
  const coral = useMaterialColors();
  const preferences = useUIStore((state) => state.notificationPreferences);
  const setPreference = useUIStore((state) => state.setNotificationPreference);

  return (
    <MaterialScreen scroll={false}>
      <MaterialTopBar title="Notifications" onBack={() => router.back()} />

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
            Push Notifications
          </Text>
          <Text
            style={{
              fontFamily: "InstrumentSans_400Regular",
              fontSize: 13,
              color: coral.muted,
              marginTop: 2,
            }}
          >
            Manage delivery channels and triggers
          </Text>
        </View>

        <View
          style={{
            backgroundColor: coral.surface,
            borderWidth: 1,
            borderColor: coral.border,
            borderRadius: 16,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 16,
            }}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text
                style={{
                  fontFamily: "InstrumentSans_600SemiBold",
                  fontSize: 14,
                  color: coral.foreground,
                }}
              >
                Friend & group invites
              </Text>
              <Text
                style={{
                  fontFamily: "InstrumentSans_400Regular",
                  fontSize: 12,
                  color: coral.muted,
                  marginTop: 2,
                }}
              >
                When someone invites you or accepts a request
              </Text>
            </View>
            <Switch
              accessibilityLabel="Friend and group invites"
              value={preferences.invites}
              onValueChange={(value) => setPreference("invites", value)}
              trackColor={{ true: coral.accent }}
            />
          </View>

          <View style={{ height: 1, backgroundColor: coral.border, opacity: 0.5 }} />

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 16,
            }}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text
                style={{
                  fontFamily: "InstrumentSans_600SemiBold",
                  fontSize: 14,
                  color: coral.foreground,
                }}
              >
                New expenses & settlements
              </Text>
              <Text
                style={{
                  fontFamily: "InstrumentSans_400Regular",
                  fontSize: 12,
                  color: coral.muted,
                  marginTop: 2,
                }}
              >
                When activity occurs in your circles
              </Text>
            </View>
            <Switch
              accessibilityLabel="New expenses and settlements"
              value={preferences.activity}
              onValueChange={(value) => setPreference("activity", value)}
              trackColor={{ true: coral.accent }}
            />
          </View>

          <View style={{ height: 1, backgroundColor: coral.border, opacity: 0.5 }} />

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 16,
            }}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text
                style={{
                  fontFamily: "InstrumentSans_600SemiBold",
                  fontSize: 14,
                  color: coral.foreground,
                }}
              >
                Scheduled reviews
              </Text>
              <Text
                style={{
                  fontFamily: "InstrumentSans_400Regular",
                  fontSize: 12,
                  color: coral.muted,
                  marginTop: 2,
                }}
              >
                When a recurring bill requires final confirmation
              </Text>
            </View>
            <Switch
              accessibilityLabel="Scheduled reviews"
              value={preferences.scheduledReviews}
              onValueChange={(value) => setPreference("scheduledReviews", value)}
              trackColor={{ true: coral.accent }}
            />
          </View>
        </View>
      </ScrollView>
    </MaterialScreen>
  );
}
