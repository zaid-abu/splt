import type { JSX } from "react";
import { View } from "react-native";
import { useMaterialColors, Eyebrow } from "@/shared/ui/material";
import { ActivityItem } from "@/features/activity/components/ActivityItem";
import type { Activity } from "@/shared/model";

interface ActivitySectionProps {
  title: string;
  data: Activity[];
}

export function ActivitySection({ title, data }: ActivitySectionProps): JSX.Element {
  const coral = useMaterialColors();

  return (
    <View style={{ marginBottom: 28 }}>
      <Eyebrow style={{ marginTop: 0 }}>{title}</Eyebrow>
      <View
        style={{
          backgroundColor: coral.surface,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: coral.border,
          overflow: "hidden",
        }}
      >
        {data.map((activity, idx) => (
          <ActivityItem
            key={activity.id}
            activity={activity}
            index={idx}
            isLast={idx === data.length - 1}
          />
        ))}
      </View>
    </View>
  );
}
