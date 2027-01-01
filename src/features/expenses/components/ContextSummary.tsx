import type { JSX } from "react";
import { Pressable, View, Text } from "react-native";
import * as icons from "lucide-react-native";
import { Card } from "@/shared/ui/primitives/Card";
import { GroupIconBadge } from "@/shared/ui/primitives/GroupIconBadge";
import { AvatarStack } from "@/shared/ui/primitives/MemberAvatar";
import { useUI } from "@/shared/ui";
import { styles } from "@/features/expenses/utils/styles";
import type { Group, User } from "@/shared/model";

export function ContextSummary({
  selectedGroup,
  selectedFriends,
  participants,
  currency,
  canChange,
  onChange,
}: {
  selectedGroup?: Group;
  selectedFriends: User[];
  participants: User[];
  currency: string;
  canChange: boolean;
  onChange: () => void;
}): JSX.Element {
  const { color, radius, space, shadow } = useUI();
  const title = selectedGroup
    ? selectedGroup.name
    : selectedFriends.map((friend) => friend.name.split(" ")[0]).join(", ");
  const Icon = selectedGroup ? icons.Users : icons.UserRound;

  return (
    <Card>
      <View style={styles.summaryRow}>
        {selectedGroup ? (
          <GroupIconBadge group={selectedGroup} size="md" />
        ) : (
          <View style={styles.contextAvatarStack}>
            <AvatarStack users={participants} max={3} />
          </View>
        )}
        <View style={styles.summaryText}>
          <View style={styles.contextTypeRow}>
            <Icon size={14} color={color.muted} strokeWidth={1.8} />
            <Text style={styles.contextTypeText}>
              {selectedGroup ? "Group expense" : "Friend expense"}
            </Text>
          </View>
          <Text numberOfLines={1} style={styles.summaryTitle}>
            {title}
          </Text>
          <Text style={styles.summaryMeta}>
            {participants.length} people · {currency}
          </Text>
        </View>
        {canChange ? (
          <Pressable
            accessibilityRole="button"
            onPress={onChange}
            style={({ pressed }) => [styles.changeButton, pressed && styles.pressed]}
          >
            <Text style={styles.changeButtonText}>Change</Text>
          </Pressable>
        ) : null}
      </View>
    </Card>
  );
}
