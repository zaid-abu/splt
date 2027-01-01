import { View } from "react-native";
import type { ComponentProps } from "react";

import { useMaterialTheme } from "../theme/useMaterialTheme";

type MaterialSurfaceTone =
  | "surface"
  | "lowest"
  | "low"
  | "container"
  | "high"
  | "highest"
  | "primary"
  | "primaryContainer"
  | "secondaryContainer"
  | "tertiaryContainer"
  | "creditContainer"
  | "errorContainer";

type MaterialSurfaceProps = ComponentProps<typeof View> & {
  tone?: MaterialSurfaceTone;
  shape?: "small" | "medium" | "large" | "extraLarge";
  outlined?: boolean;
};

export function MaterialSurface({
  tone = "surface",
  shape = "medium",
  outlined = false,
  style,
  ...props
}: MaterialSurfaceProps) {
  const theme = useMaterialTheme();
  const backgroundColor = {
    surface: theme.colors.surface,
    lowest: theme.colors.surfaceContainerLowest,
    low: theme.colors.surfaceContainerLow,
    container: theme.colors.surfaceContainer,
    high: theme.colors.surfaceContainerHigh,
    highest: theme.colors.surfaceContainerHighest,
    primary: theme.colors.primary,
    primaryContainer: theme.colors.primaryContainer,
    secondaryContainer: theme.colors.secondaryContainer,
    tertiaryContainer: theme.colors.tertiaryContainer,
    creditContainer: theme.colors.creditContainer,
    errorContainer: theme.colors.errorContainer,
  }[tone];

  return (
    <View
      {...props}
      style={[
        {
          backgroundColor,
          borderColor: outlined ? theme.colors.outlineVariant : "transparent",
          borderRadius: theme.shapes[shape],
          borderWidth: outlined ? 1 : 0,
        },
        style,
      ]}
    />
  );
}
