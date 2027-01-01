import { Text } from "react-native";
import type { ComponentProps } from "react";

import { useMaterialTheme } from "../theme/useMaterialTheme";

type MaterialTextVariant = keyof ReturnType<typeof useMaterialTheme>["typography"];

type MaterialTextProps = ComponentProps<typeof Text> & {
  variant?: MaterialTextVariant;
  color?: string;
};

export function MaterialText({ variant = "bodyLarge", color, style, ...props }: MaterialTextProps) {
  const theme = useMaterialTheme();
  const textStyle = theme.typography[variant];

  return (
    <Text
      {...props}
      maxFontSizeMultiplier={1.3}
      style={[
        {
          color: color ?? theme.colors.onSurface,
          fontFamily: textStyle.fontFamily,
          fontSize: textStyle.fontSize,
          fontWeight: textStyle.fontWeight,
          letterSpacing: textStyle.letterSpacing,
          lineHeight: textStyle.lineHeight,
        },
        style,
      ]}
    />
  );
}
