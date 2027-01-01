import { AccessibilityInfo } from "react-native";
import { useState, useEffect } from "react";
import { useUIStore } from "@/shared/state/useUIStore";

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  const appPreference = useUIStore((state) => state.reduceMotion);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduced);
    return () => sub.remove();
  }, []);

  return reduced || appPreference;
}
