import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Button, H2, Paragraph, Spinner, XStack, YStack } from "tamagui";
import FormField from "../../components/common/FormField";
import { useAppDispatch, useAppSelector } from "../../store";
import { clearAuthError, register } from "../../store/authSlice";
import { validateEmail, validateName, validatePassword } from "../../utils/validate";
import { useResponsive } from "../../hooks/useResponsive";
import { RootScreenProps } from "../../navigation/types";
import { colors } from "../../theme/colors";

export default function RegisterScreen({ navigation }: RootScreenProps<"Register">) {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((s) => s.auth);
  const insets = useSafeAreaInsets();
  const { formMaxWidth } = useResponsive();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({ name: "", email: "", password: "", confirm: "" });

  useEffect(() => () => void dispatch(clearAuthError()), []);

  const update = (key: keyof typeof form) => (value: string) => setForm({ ...form, [key]: value });

  const handleRegister = () => {
    const newErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirm: form.confirm !== form.password ? "Passwords do not match" : "",
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;
    dispatch(register({ name: form.name, email: form.email, password: form.password }));
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 24, paddingTop: insets.top + 24 }}
        keyboardShouldPersistTaps="handled"
        style={{ backgroundColor: colors.white }}
      >
        <YStack w="100%" maxW={formMaxWidth} self="center" gap="$3">
          <YStack items="center" gap="$2" mb="$3">
            <H2 color={colors.text} fontWeight="800">
              Create account
            </H2>
            <Paragraph color={colors.muted}>Start learning something new today</Paragraph>
          </YStack>

          {/* Mỗi ô nhập xuất hiện lần lượt */}
          {(
            [
              { key: "name", label: "Full name", placeholder: "Nguyen Van A" },
              { key: "email", label: "Email", placeholder: "you@example.com" },
              { key: "password", label: "Password", placeholder: "At least 6 characters" },
              { key: "confirm", label: "Confirm password", placeholder: "Repeat password" },
            ] as const
          ).map((f, i) => (
            <Animated.View key={f.key} entering={FadeInDown.delay(i * 80).duration(400)}>
              <FormField
                label={f.label}
                value={form[f.key]}
                onChangeText={update(f.key)}
                placeholder={f.placeholder}
                keyboardType={f.key === "email" ? "email-address" : "default"}
                secure={f.key === "password" || f.key === "confirm"}
                error={errors[f.key]}
              />
            </Animated.View>
          ))}

          {error && (
            <YStack bg="#FDEDEC" p="$3" rounded="$3">
              <Paragraph color={colors.danger}>{error}</Paragraph>
            </YStack>
          )}

          <Button
            mt="$2"
            bg={colors.primary}
            color={colors.white}
            fontWeight="700"
            disabled={loading}
            onPress={handleRegister}
            icon={loading ? <Spinner color={colors.white} /> : undefined}
          >
            {loading ? "Creating account..." : "Sign up"}
          </Button>

          <XStack justify="center" gap="$2" mt="$2">
            <Paragraph color={colors.muted}>Already have an account?</Paragraph>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Paragraph color={colors.primary} fontWeight="700">
                Log in
              </Paragraph>
            </TouchableOpacity>
          </XStack>
        </YStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
