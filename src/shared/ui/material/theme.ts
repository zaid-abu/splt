import { MATERIAL_COLORS } from "@/shared/ui/theme/tokens";

function materialPalette(colors: (typeof MATERIAL_COLORS)["light"]) {
  return {
    bg: colors.background,
    surface: colors.surfaceContainerLow,
    foreground: colors.onSurface,
    muted: colors.onSurfaceVariant,
    border: colors.outlineVariant,
    accent: colors.primary,
    accentInk: colors.onPrimaryContainer,
    accentSoft: colors.primaryContainer,
    inkOnAccent: colors.onPrimary,
    positive: colors.credit,
    positiveSoft: colors.creditContainer,
    negative: colors.error,
    negativeSoft: colors.errorContainer,
    warning: colors.tertiary,
    warningSoft: colors.tertiaryContainer,
    focus: colors.primary,
    balanceSurface: colors.secondaryContainer,
    balanceForeground: colors.onSecondaryContainer,
    avatarSoft: colors.secondaryContainer,
    avatarInk: colors.onSecondaryContainer,
  };
}

export const MATERIAL_ADAPTER_COLORS = {
  light: materialPalette(MATERIAL_COLORS.light),
  dark: materialPalette(MATERIAL_COLORS.dark),
} as const;
