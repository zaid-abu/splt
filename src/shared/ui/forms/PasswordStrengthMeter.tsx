import { useMemo } from "react";
import { View, Text } from "react-native";
import { evaluatePasswordStrength } from "@/shared/lib/passwordStrength";
import { useUI } from "@/shared/ui";

interface PasswordStrengthMeterProps {
  password: string;
}

export function PasswordStrengthMeter({
  password,
}: PasswordStrengthMeterProps): React.JSX.Element | null {
  const { color } = useUI();
  const result = useMemo(() => evaluatePasswordStrength(password), [password]);

  const FILL_COLORS = [color.border, color.muted, color.muted, color.text];
  const LABEL_COLORS = [color.muted, color.muted, color.muted, color.text];

  const showMeter = password.length > 0;

  if (!showMeter) return null;

  return (
    <View style={{ marginTop: -16, marginBottom: 8 }}>
      <View style={{ flexDirection: "row", gap: 6, marginBottom: 6 }}>
        {[0, 1, 2].map((index) => (
          <View
            key={index}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              backgroundColor: index < result.score ? FILL_COLORS[result.score] : color.border,
            }}
          />
        ))}
      </View>
      <Text
        style={{
          fontSize: 12,
          fontFamily: "InstrumentSans_500Medium",
          color: LABEL_COLORS[result.score],
        }}
      >
        {result.label}
      </Text>
    </View>
  );
}
