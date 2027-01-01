import { ActivityIndicator, Pressable, Text } from "react-native";
import type { ComponentProps, ReactNode } from "react";

import { useMaterialTheme } from "../theme/useMaterialTheme";

type MaterialButtonVariant = "filled" | "tonal" | "outlined" | "text" | "danger";

type MaterialButtonProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  label: string;
  variant?: MaterialButtonVariant;
  icon?: ReactNode;
  loading?: boolean;
};

export function MaterialButton({
  label,
  variant = "filled",
  icon,
  loading = false,
  disabled,
  style,
  ...props
}: MaterialButtonProps) {
  const theme = useMaterialTheme();
  const isDisabled = disabled || loading;

  const palette = {
    filled: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
      foreground: theme.colors.onPrimary,
    },
    tonal: {
      backgroundColor: theme.colors.primaryContainer,
      borderColor: theme.colors.primaryContainer,
      foreground: theme.colors.onPrimaryContainer,
    },
    outlined: {
      backgroundColor: "transparent",
      borderColor: theme.colors.outline,
      foreground: theme.colors.primary,
    },
    text: {
      backgroundColor: "transparent",
      borderColor: "transparent",
      foreground: theme.colors.primary,
    },
    danger: {
      backgroundColor: theme.colors.errorContainer,
      borderColor: theme.colors.errorContainer,
      foreground: theme.colors.onErrorContainer,
    },
  }[variant];

  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      style={(state) => [
        {
          minHeight: 48,
          minWidth: 48,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          gap: theme.spacing.sm,
          paddingHorizontal: theme.spacing.xl,
          borderRadius: theme.shapes.full,
          borderWidth: variant === "outlined" ? 1 : 0,
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
          opacity: isDisabled ? 0.38 : state.pressed ? 0.82 : 1,
        },
        typeof style === "function" ? style(state) : style,
      ]}
    >
      {loading ? <ActivityIndicator color={palette.foreground} /> : icon}
      {!loading ? (
        <Text
          style={{
            color: palette.foreground,
            fontFamily: theme.typography.labelLarge.fontFamily,
            fontSize: theme.typography.labelLarge.fontSize,
            fontWeight: theme.typography.labelLarge.fontWeight,
            letterSpacing: theme.typography.labelLarge.letterSpacing,
          }}
        >
          {label}
        </Text>
      ) : null}
    </Pressable>
  );
}
