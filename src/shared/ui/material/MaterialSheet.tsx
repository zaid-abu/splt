import { useEffect, useRef, useCallback, useState } from "react";
import type { ReactNode } from "react";
import { Modal, Pressable, View, ScrollView, Animated, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMaterialColors } from "./useMaterial";
import { useReducedMotion } from "@/shared/lib/useReducedMotion";

type MaterialSheetProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
};

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export function MaterialSheet({ visible, onClose, children }: MaterialSheetProps) {
  const insets = useSafeAreaInsets();
  const coral = useMaterialColors();
  const reduceMotion = useReducedMotion();
  const [modalVisible, setModalVisible] = useState(false);
  const [translateY] = useState(() => new Animated.Value(SCREEN_HEIGHT));
  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const prevVisible = useRef(false);

  const animateOut = useCallback(
    (callback?: () => void) => {
      if (reduceMotion) {
        translateY.setValue(SCREEN_HEIGHT);
        backdropOpacity.setValue(0);
        setModalVisible(false);
        callback?.();
        return;
      }

      Animated.parallel([
        Animated.timing(translateY, {
          toValue: SCREEN_HEIGHT,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setModalVisible(false);
        callback?.();
      });
    },
    [backdropOpacity, reduceMotion, translateY]
  );

  const handleClose = useCallback(() => {
    animateOut(() => onClose());
  }, [animateOut, onClose]);

  useEffect(() => {
    if (visible) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setModalVisible(true);
      if (reduceMotion) {
        translateY.stopAnimation();
        backdropOpacity.stopAnimation();
        translateY.setValue(0);
        backdropOpacity.setValue(1);
        prevVisible.current = visible;
        return;
      }
      if (!prevVisible.current) {
        translateY.setValue(SCREEN_HEIGHT * 0.1);
        backdropOpacity.setValue(0);
        Animated.parallel([
          Animated.spring(translateY, {
            toValue: 0,
            damping: 28,
            stiffness: 360,
            mass: 0.85,
            useNativeDriver: true,
          }),
          Animated.timing(backdropOpacity, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }),
        ]).start();
      }
    } else if (!visible && prevVisible.current) {
      animateOut();
    }
    prevVisible.current = visible;
  }, [visible, animateOut, translateY, backdropOpacity, reduceMotion]);

  if (!modalVisible) return null;

  return (
    <Modal
      visible
      transparent
      statusBarTranslucent
      onRequestClose={handleClose}
      animationType="none"
    >
      <View style={{ flex: 1 }}>
        <Animated.View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(15, 25, 40, 0.34)",
            opacity: backdropOpacity,
          }}
        >
          <Pressable style={{ flex: 1 }} onPress={handleClose} />
        </Animated.View>

        <Animated.View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            transform: [{ translateY }],
          }}
        >
          <View
            style={{
              backgroundColor: coral.surface,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              paddingTop: 10,
              paddingBottom: insets.bottom + 16,
              maxHeight: SCREEN_HEIGHT * 0.8,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.12,
              shadowRadius: 16,
              elevation: 12,
            }}
          >
            <View
              style={{
                width: 38,
                height: 5,
                borderRadius: 4,
                backgroundColor: coral.border,
                alignSelf: "center",
                marginBottom: 14,
              }}
            />
            <ScrollView
              showsVerticalScrollIndicator={false}
              bounces={false}
              keyboardShouldPersistTaps="handled"
            >
              {children}
            </ScrollView>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
