import { useMemo } from "react";
import { useUIStore } from "@/shared/state/useUIStore";
import { MATERIAL_ADAPTER_COLORS } from "./theme";

export function useMaterialColors() {
  const isDark = useUIStore((s) => s.isDarkMode);
  return useMemo(() => MATERIAL_ADAPTER_COLORS[isDark ? "dark" : "light"], [isDark]);
}
