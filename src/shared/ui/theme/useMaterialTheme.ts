import { useUIStore } from "@/shared/state/useUIStore";
import {
  getMaterialColors,
  MATERIAL_ELEVATION,
  MATERIAL_MOTION,
  MATERIAL_SHAPES,
  MATERIAL_SPACING,
  MATERIAL_TYPOGRAPHY,
} from "./tokens";

export function useMaterialTheme() {
  const isDarkMode = useUIStore((state) => state.isDarkMode);

  return {
    isDarkMode,
    colors: getMaterialColors(isDarkMode ? "dark" : "light"),
    typography: MATERIAL_TYPOGRAPHY,
    shapes: MATERIAL_SHAPES,
    spacing: MATERIAL_SPACING,
    elevation: MATERIAL_ELEVATION,
    motion: MATERIAL_MOTION,
  };
}
