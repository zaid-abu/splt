import type { JSX } from "react";
import { Alert, View, Text, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";

import { MaterialScreen } from "@/shared/ui/material/MaterialScreen";
import { MaterialTopBar } from "@/shared/ui/material/MaterialTopBar";
import { MaterialField } from "@/shared/ui/material/MaterialField";
import { MaterialButton } from "@/shared/ui/material/MaterialButton";
import { useMaterialColors } from "@/shared/ui/material/useMaterial";
import { useProfile } from "@/features/profile/hooks/useProfile";
import { CAPABILITIES } from "@/shared/config/capabilities";

export default function SecurityScreen(): JSX.Element {
  const router = useRouter();
  const coral = useMaterialColors();
  const { currentUser, signOut, deleteAccount } = useProfile();

  const handleRowPress = (path: string) => {
    void Haptics.selectionAsync();
    router.push(path as any);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete account?",
      "Your access will be revoked and your profile will be removed. Shared expense records may remain visible to circle members.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete account",
          style: "destructive",
          onPress: () => {
            if (currentUser?.id) void deleteAccount(currentUser.id);
          },
        },
      ]
    );
  };

  return (
    <MaterialScreen scroll={false}>
      <MaterialTopBar title="Profile and security" onBack={() => router.back()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40, gap: 18 }}
      >
        <View style={{ marginTop: 8 }}>
          <MaterialField
            label="Password"
            value="••••••••••••"
            editable={false}
            style={{ opacity: 0.6 }}
          />
          <Text
            onPress={() => handleRowPress("/profile/change-password")}
            style={{
              fontFamily: "InstrumentSans_600SemiBold",
              fontSize: 13,
              color: coral.accent,
              marginTop: 8,
              alignSelf: "flex-end",
            }}
          >
            Change password
          </Text>
        </View>

        <View
          style={{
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
            Account deletion immediately revokes access, hides your profile, and cancels pending
            actions. Past expense records belong to the mutual circles.
          </Text>
        </View>

        <View style={{ gap: 10, marginTop: 12 }}>
          <MaterialButton
            label="Sign out of this session"
            variant="secondary"
            onPress={() => signOut()}
          />
          {CAPABILITIES.accountDeletion && (
            <MaterialButton label="Delete account" variant="danger" onPress={handleDeleteAccount} />
          )}
        </View>
      </ScrollView>
    </MaterialScreen>
  );
}
