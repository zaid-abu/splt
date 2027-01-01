import { StatusBar } from "expo-status-bar";
import { useUIStore } from "@/shared/state/useUIStore";

export function ThemedStatusBar() {
  const isDarkMode = useUIStore((s) => s.isDarkMode);
  return <StatusBar style={isDarkMode ? "light" : "dark"} />;
}
