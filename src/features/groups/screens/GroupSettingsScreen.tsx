import { useState } from "react";
import { View, ScrollView, Text, Pressable, Switch } from "react-native";
import * as Haptics from "expo-haptics";
import * as icons from "lucide-react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

import { MaterialScreen } from "@/shared/ui/material/MaterialScreen";
import { MaterialTopBar } from "@/shared/ui/material/MaterialTopBar";
import { MaterialField } from "@/shared/ui/material/MaterialField";
import { MaterialButton } from "@/shared/ui/material/MaterialButton";
import { MaterialSelect, type SelectOption } from "@/shared/ui/material/MaterialSelect";
import { Eyebrow } from "@/shared/ui/material/Eyebrow";
import { MoneyRow } from "@/shared/ui/material/MoneyRow";
import { useMaterialColors } from "@/shared/ui/material/useMaterial";

import { useGroupSettings } from "@/features/groups/hooks/useGroupSettings";
import { useAuth } from "@/shared/state/AuthContext";
import { AppUserAvatar } from "@/shared/ui/primitives/MemberAvatar";
import { ConfirmationSheet } from "@/shared/ui/layout/ConfirmationSheet";
import { UserSearchBottomSheet } from "@/features/groups/components/UserSearchBottomSheet";
import { GROUP_ICONS } from "@/shared/config/icons";
import { CURRENCIES } from "@/shared/model";

export default function GroupSettingsScreen() {
  const router = useRouter();
  const coral = useMaterialColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { currentUser } = useAuth();

  const {
    group,
    name,
    setName,
    nameError,
    setNameError,
    description,
    setDescription,
    icon,
    setIcon,
    currencyCode,
    setCurrencyCode,
    simplifyDebts,
    setSimplifyDebts,
    defaultSplitMethod,
    setDefaultSplitMethod,
    newExpenseAlerts,
    setNewExpenseAlerts,
    loading,
    balances,
    permissions,
    currentMember,
    blockingBalances,
    deleteSheetRef,
    leaveSheetRef,
    removeMemberSheetRef,
    memberToRemove,
    handleSave,
    handleRemoveMemberClick,
    confirmRemoveMember,
    handleAddMember,
    handleDeleteGroup,
    handleLeaveGroup,
  } = useGroupSettings(id || "");

  const [showSearchSheet, setShowSearchSheet] = useState(false);

  if (!group) {
    return (
      <MaterialScreen scroll={false}>
        <MaterialTopBar title="Settings" onBack={() => router.back()} />
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80 }}>
          <Text
            style={{
              fontFamily: "InstrumentSans_600SemiBold",
              fontSize: 18,
              color: coral.foreground,
              marginBottom: 8,
            }}
          >
            Group not found
          </Text>
          <Text
            style={{ fontFamily: "InstrumentSans_400Regular", fontSize: 14, color: coral.muted }}
          >
            This group may have been deleted.
          </Text>
          <View style={{ marginTop: 24, width: "100%" }}>
            <MaterialButton label="Go back" onPress={() => router.back()} variant="text" />
          </View>
        </View>
      </MaterialScreen>
    );
  }

  const currencyOptions: SelectOption[] = CURRENCIES.map((c) => ({
    label: `${c.symbol} ${c.code}`,
    value: c.code,
  }));

  const splitMethodOptions: SelectOption[] = [
    { label: "Equal", value: "equal" },
    { label: "Custom", value: "custom" },
    { label: "Percentage", value: "percentage" },
  ];

  const canEdit = permissions?.canEdit ?? false;
  const canDelete = permissions?.canDelete ?? false;
  const canLeave = permissions?.canLeave ?? false;
  const canAddMember = permissions?.canAddMember ?? false;

  const hasBlockers = blockingBalances.length > 0;

  function blockerSummary(): string {
    if (!hasBlockers) return "";
    const lines = blockingBalances.map(
      (b) => `${b.userName}: ${b.amount > 0 ? "+" : ""}${b.amount.toFixed(2)}`
    );
    return `\n\nOutstanding balances in ${group?.currency ?? ""}:\n${lines.join("\n")}`;
  }

  return (
    <MaterialScreen contentContainerStyle={{ gap: 4 }}>
      <MaterialTopBar title={group.name} onBack={() => router.back()} />

      <Text
        style={{
          fontFamily: "InstrumentSans_400Regular",
          fontSize: 14,
          color: coral.muted,
          lineHeight: 20,
          marginTop: 4,
          marginBottom: 8,
        }}
      >
        Changes apply to {group.name} after the current group data has loaded.
      </Text>

      {canEdit && (
        <>
          <Eyebrow>Identity</Eyebrow>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 10, paddingBottom: 4 }}
          >
            {GROUP_ICONS.map((i) => {
              const Ico = (icons as any)[i] || icons.HelpCircle;
              const isSelected = icon === i;
              return (
                <Pressable
                  key={i}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setIcon(i);
                  }}
                >
                  <View
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: isSelected ? coral.accent : coral.surface,
                      borderWidth: 1,
                      borderColor: isSelected ? coral.accent : coral.border,
                    }}
                  >
                    <Ico
                      size={22}
                      color={isSelected ? coral.inkOnAccent : coral.foreground}
                      strokeWidth={isSelected ? 2 : 1.5}
                    />
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>

          <MaterialField
            label="Name"
            placeholder="Group name"
            value={name}
            onChangeText={(v) => {
              setNameError("");
              setName(v);
            }}
            error={nameError}
          />

          <MaterialField
            label="Description"
            placeholder="Optional description"
            value={description}
            onChangeText={setDescription}
          />

          <Eyebrow>Finance</Eyebrow>

          <MaterialSelect
            label="Currency"
            options={currencyOptions}
            value={currencyCode}
            onValueChange={setCurrencyCode}
            placeholder="Select currency"
          />

          <MaterialSelect
            label="Default split method"
            options={splitMethodOptions}
            value={defaultSplitMethod}
            onValueChange={(value) => setDefaultSplitMethod(value as any)}
            placeholder="Select method"
          />

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: 52,
              marginTop: 8,
            }}
          >
            <Text
              style={{
                fontFamily: "InstrumentSans_400Regular",
                fontSize: 16,
                color: coral.foreground,
              }}
            >
              Simplify debts
            </Text>
            <Switch
              value={simplifyDebts}
              onValueChange={(v) => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSimplifyDebts(v);
              }}
              trackColor={{ false: coral.border, true: coral.accent }}
              thumbColor="white"
            />
          </View>
        </>
      )}

      {currentMember && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: 52,
            marginTop: 8,
          }}
        >
          <Text
            style={{
              fontFamily: "InstrumentSans_400Regular",
              fontSize: 16,
              color: coral.foreground,
            }}
          >
            New expense alerts
          </Text>
          <Switch
            value={newExpenseAlerts}
            onValueChange={(v) => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setNewExpenseAlerts(v);
            }}
            trackColor={{ false: coral.border, true: coral.accent }}
            thumbColor="white"
          />
        </View>
      )}

      <MaterialField
        label="Members"
        value={group.members
          .map((m) => (m.userId === currentUser.id ? "You" : m.user.name))
          .join(", ")}
        editable={false}
      />
      <Text
        style={{
          fontFamily: "InstrumentSans_400Regular",
          fontSize: 12,
          color: coral.muted,
          marginTop: -1,
        }}
      >
        {group.members.length} people
      </Text>

      <View style={{ gap: 4 }}>
        {group.members.map((member) => {
          const balance = balances.get(member.userId) ?? 0;
          const isCurrentUser = member.userId === currentUser.id;
          const balanceStr =
            Math.abs(balance) < 0.01
              ? "Settled"
              : `${balance > 0 ? "+" : ""}${
                  balance.toFixed
                    ? balance.toFixed(2)
                    : balance.toFixed
                      ? balance.toFixed(2)
                      : String(balance)
                }`;

          return (
            <MoneyRow
              key={member.userId}
              avatar={<AppUserAvatar user={member.user} size="sm" />}
              title={isCurrentUser ? "You" : member.user.name}
              subtitle={isCurrentUser ? undefined : member.user.email}
              amount={balanceStr}
              amountTone={
                Math.abs(balance) < 0.01 ? "neutral" : balance > 0 ? "positive" : "negative"
              }
              rightElement={
                !isCurrentUser && permissions?.canRemoveMember(member.userId) ? (
                  <Pressable
                    onPress={() => handleRemoveMemberClick(member.userId, member.user.name)}
                    style={{
                      minWidth: 44,
                      minHeight: 44,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <icons.Trash2 size={18} color={coral.muted} strokeWidth={1.5} />
                  </Pressable>
                ) : undefined
              }
            />
          );
        })}
      </View>

      {canAddMember && (
        <MaterialButton
          label="+ Add member"
          variant="secondary"
          onPress={() => setShowSearchSheet(true)}
        />
      )}

      <View style={{ height: 8 }} />

      {canEdit && (
        <MaterialButton
          label="Save Changes"
          onPress={handleSave}
          disabled={loading}
          loading={loading}
        />
      )}

      <View style={{ height: 16 }} />

      {canDelete && (
        <MaterialButton
          label={`Delete "${group.name}"`}
          variant="danger"
          onPress={() => deleteSheetRef.current?.present()}
        />
      )}

      {canLeave && (
        <MaterialButton
          label="Leave group"
          variant="text"
          onPress={() => leaveSheetRef.current?.present()}
        />
      )}

      <View style={{ height: 40 }} />

      <ConfirmationSheet
        title="Delete Group?"
        description={
          hasBlockers
            ? `"${group.name}" has outstanding balances. Deleting will pause the group — history remains and invitations are cancelled.${blockerSummary()}`
            : `Are you sure you want to delete "${group.name}"? This cannot be undone.`
        }
        confirmLabel="Delete"
        confirmTone="danger"
        sheetRef={deleteSheetRef}
        onConfirm={handleDeleteGroup}
      />

      <ConfirmationSheet
        title="Remove Member?"
        description={
          memberToRemove && blockingBalances.some((b) => b.userId === memberToRemove.id)
            ? `${memberToRemove.name} has an outstanding balance. Remove them anyway?${blockerSummary()}`
            : `Are you sure you want to remove ${memberToRemove?.name} from "${group.name}"?`
        }
        confirmLabel="Remove"
        confirmTone="danger"
        sheetRef={removeMemberSheetRef}
        onConfirm={confirmRemoveMember}
      />

      <ConfirmationSheet
        title="Leave Group?"
        description={
          hasBlockers
            ? `"${group.name}" has outstanding balances in your name. Settle them before leaving.${blockerSummary()}`
            : `Are you sure you want to leave "${group.name}"? Your expense history will be preserved.`
        }
        confirmLabel="Leave"
        confirmTone="brand"
        sheetRef={leaveSheetRef}
        onConfirm={handleLeaveGroup}
      />

      <UserSearchBottomSheet
        visible={showSearchSheet}
        onClose={() => setShowSearchSheet(false)}
        onSelect={handleAddMember}
        excludeUserIds={group.members.map((m) => m.userId)}
        title="Add to Group"
      />
    </MaterialScreen>
  );
}
