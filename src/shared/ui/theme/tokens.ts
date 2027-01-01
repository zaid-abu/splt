import type { ColorSchemeName } from "react-native";

export type MaterialColorScheme = Exclude<ColorSchemeName, null> | "light" | "dark";

export type MaterialColors = {
  background: string;
  onBackground: string;
  surface: string;
  onSurface: string;
  surfaceVariant: string;
  onSurfaceVariant: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  outline: string;
  outlineVariant: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  credit: string;
  onCredit: string;
  creditContainer: string;
  onCreditContainer: string;
  scrim: string;
};

export type MaterialTypography = {
  displayLarge: TextStyleToken;
  headlineLarge: TextStyleToken;
  headlineMedium: TextStyleToken;
  titleLarge: TextStyleToken;
  titleMedium: TextStyleToken;
  bodyLarge: TextStyleToken;
  bodyMedium: TextStyleToken;
  labelLarge: TextStyleToken;
  labelMedium: TextStyleToken;
  numeric: TextStyleToken;
};

export type TextStyleToken = {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  fontWeight: "400" | "500" | "600";
};

export const MATERIAL_COLORS = {
  light: {
    background: "#FFF8F6",
    onBackground: "#241A18",
    surface: "#FFF8F6",
    onSurface: "#241A18",
    surfaceVariant: "#F5DED9",
    onSurfaceVariant: "#55433F",
    surfaceContainerLowest: "#FFFFFF",
    surfaceContainerLow: "#FFF1EE",
    surfaceContainer: "#FCEAE6",
    surfaceContainerHigh: "#F7DFDC",
    surfaceContainerHighest: "#F1D9D6",
    outline: "#88736E",
    outlineVariant: "#D9C2BD",
    primary: "#9E3F34",
    onPrimary: "#FFFFFF",
    primaryContainer: "#FFDAD4",
    onPrimaryContainer: "#3B0905",
    secondary: "#77574F",
    onSecondary: "#FFFFFF",
    secondaryContainer: "#FFDAD1",
    onSecondaryContainer: "#2C1510",
    tertiary: "#6D5D19",
    onTertiary: "#FFFFFF",
    tertiaryContainer: "#F7E4A3",
    onTertiaryContainer: "#221B00",
    error: "#BA1A1A",
    onError: "#FFFFFF",
    errorContainer: "#FFDAD6",
    onErrorContainer: "#410002",
    credit: "#176B43",
    onCredit: "#FFFFFF",
    creditContainer: "#A8F2C9",
    onCreditContainer: "#002113",
    scrim: "#000000",
  },
  dark: {
    background: "#1A1110",
    onBackground: "#F5DED9",
    surface: "#1A1110",
    onSurface: "#F5DED9",
    surfaceVariant: "#55433F",
    onSurfaceVariant: "#D9C2BD",
    surfaceContainerLowest: "#140C0B",
    surfaceContainerLow: "#231917",
    surfaceContainer: "#271D1B",
    surfaceContainerHigh: "#322522",
    surfaceContainerHighest: "#3D2D2A",
    outline: "#A38D87",
    outlineVariant: "#55433F",
    primary: "#FFB4A8",
    onPrimary: "#5F160E",
    primaryContainer: "#7D2A20",
    onPrimaryContainer: "#FFDAD4",
    secondary: "#E7BDB3",
    onSecondary: "#442A24",
    secondaryContainer: "#5D4038",
    onSecondaryContainer: "#FFDAD1",
    tertiary: "#DAC66F",
    onTertiary: "#393000",
    tertiaryContainer: "#534700",
    onTertiaryContainer: "#F7E4A3",
    error: "#FFB4AB",
    onError: "#690005",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",
    credit: "#8BD5AC",
    onCredit: "#003820",
    creditContainer: "#005331",
    onCreditContainer: "#A8F2C9",
    scrim: "#000000",
  },
} satisfies Record<"light" | "dark", MaterialColors>;

export const MATERIAL_TYPOGRAPHY: MaterialTypography = {
  displayLarge: {
    fontFamily: "InstrumentSans_600SemiBold",
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.5,
    fontWeight: "600",
  },
  headlineLarge: {
    fontFamily: "InstrumentSans_600SemiBold",
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.35,
    fontWeight: "600",
  },
  headlineMedium: {
    fontFamily: "InstrumentSans_600SemiBold",
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.25,
    fontWeight: "600",
  },
  titleLarge: {
    fontFamily: "InstrumentSans_600SemiBold",
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: 0,
    fontWeight: "600",
  },
  titleMedium: {
    fontFamily: "InstrumentSans_600SemiBold",
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.15,
    fontWeight: "600",
  },
  bodyLarge: {
    fontFamily: "InstrumentSans_400Regular",
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.15,
    fontWeight: "400",
  },
  bodyMedium: {
    fontFamily: "InstrumentSans_400Regular",
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.25,
    fontWeight: "400",
  },
  labelLarge: {
    fontFamily: "InstrumentSans_600SemiBold",
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
    fontWeight: "600",
  },
  labelMedium: {
    fontFamily: "InstrumentSans_600SemiBold",
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.5,
    fontWeight: "600",
  },
  numeric: {
    fontFamily: "IBMPlexMono_600SemiBold",
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0,
    fontWeight: "600",
  },
};

export const MATERIAL_SHAPES = {
  extraSmall: 8,
  small: 12,
  medium: 16,
  large: 24,
  extraLarge: 32,
  full: 9999,
} as const;

export const MATERIAL_SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const MATERIAL_ELEVATION = {
  level0: 0,
  level1: 1,
  level2: 3,
  level3: 6,
  level4: 8,
  level5: 12,
} as const;

export const MATERIAL_MOTION = {
  fast: 150,
  standard: 250,
  expressive: 400,
  spring: {
    damping: 18,
    stiffness: 240,
    mass: 0.8,
  },
} as const;

export function getMaterialColors(scheme: MaterialColorScheme): MaterialColors {
  return MATERIAL_COLORS[scheme === "dark" ? "dark" : "light"];
}
