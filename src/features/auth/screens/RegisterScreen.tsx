import { useRouter } from "expo-router";
import type { JSX } from "react";
import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as Haptics from "expo-haptics";
import { Eye, EyeOff } from "lucide-react-native";
import { MaterialScreen } from "@/shared/ui/material/MaterialScreen";
import { MaterialTopBar } from "@/shared/ui/material/MaterialTopBar";
import { MaterialButton } from "@/shared/ui/material/MaterialButton";
import { MaterialField } from "@/shared/ui/material/MaterialField";
import { LargeTitle } from "@/shared/ui/material/LargeTitle";
import { useMaterialColors } from "@/shared/ui/material/useMaterial";
import { useAuth } from "@/shared/state/AuthContext";
import { useSignUp } from "@/features/auth/hooks/useAuthMutations";
import { registerSchema, type RegisterFormData } from "@/shared/validation/schemas";
import { useAppToast } from "@/shared/hooks/useAppToast";

export default function RegisterScreen(): JSX.Element {
  const router = useRouter();
  const coral = useMaterialColors();
  const { toast } = useAppToast();
  const { requireEmailVerification, refreshAuth } = useAuth();
  const { mutateAsync: signUp, isPending } = useSignUp();

  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (data: RegisterFormData): Promise<void> => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      const result = await signUp(data);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      if (result.requiresEmailVerification) {
        requireEmailVerification(result.email);
        router.replace({ pathname: "/verify-email", params: { email: result.email } });
        return;
      }
      await refreshAuth();
      router.replace("/");
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      toast.show({
        label: "Registration failed",
        description: error instanceof Error ? error.message : "Could not create account.",
        variant: "danger",
        placement: "top",
      });
    }
  };

  const onInvalid = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  };

  return (
    <MaterialScreen>
      <MaterialTopBar title="Create account" onBack={() => router.back()} />

      <LargeTitle>Start with you.</LargeTitle>
      <Text
        style={{
          fontFamily: "InstrumentSans_400Regular",
          fontSize: 17,
          lineHeight: 26,
          color: coral.muted,
          marginBottom: 28,
        }}
      >
        Your name helps friends recognize you. You can change it later.
      </Text>

      <View style={{ gap: 16 }}>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <MaterialField
              label="Name"
              placeholder="John Doe"
              autoCapitalize="words"
              autoComplete="name"
              returnKeyType="next"
              error={errors.name?.message}
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <MaterialField
              label="Email"
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              returnKeyType="next"
              error={errors.email?.message}
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
            />
          )}
        />

        <View>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <MaterialField
                label="Password"
                placeholder="At least 8 characters"
                secureTextEntry={!showPassword}
                autoComplete="new-password"
                returnKeyType="next"
                error={errors.password?.message}
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                style={{ paddingRight: 44 }}
              />
            )}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={showPassword ? "Hide password" : "Show password"}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setShowPassword(!showPassword);
            }}
            style={{
              position: "absolute",
              right: 12,
              top: 38,
              padding: 4,
            }}
          >
            {showPassword ? (
              <EyeOff size={20} color={coral.muted} strokeWidth={1.6} />
            ) : (
              <Eye size={20} color={coral.muted} strokeWidth={1.6} />
            )}
          </Pressable>
          <Text
            style={{
              fontFamily: "InstrumentSans_400Regular",
              fontSize: 12,
              color: coral.muted,
              marginTop: 8,
            }}
          >
            Use at least 8 characters with a number or symbol.
          </Text>
        </View>

        <View style={{ marginTop: 8 }}>
          <MaterialButton
            label="Continue"
            variant="primary"
            onPress={handleSubmit(onSubmit, onInvalid)}
            loading={isPending}
          />
        </View>

        <MaterialButton
          label="Already have an account? Sign in"
          variant="secondary"
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push("/(auth)/login");
          }}
        />
      </View>
    </MaterialScreen>
  );
}
