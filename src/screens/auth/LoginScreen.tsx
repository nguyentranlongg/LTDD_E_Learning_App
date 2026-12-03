import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { Button, H2, Paragraph, Spinner, XStack, YStack } from "tamagui";
import FormField from "../../components/common/FormField";
import { useAppDispatch, useAppSelector } from "../../store";
import { clearAuthError, login } from "../../store/authSlice";
import { validateEmail, validatePassword } from "../../utils/validate";
import { useResponsive } from "../../hooks/useResponsive";
import { RootScreenProps } from "../../navigation/types";
import { colors } from "../../theme/colors";

export default function LoginScreen({ navigation }: RootScreenProps<"Login">) {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((s) => s.auth);
  const insets = useSafeAreaInsets();
  const { formMaxWidth } = useResponsive();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });

  // Xóa lỗi cũ khi rời màn hình
  useEffect(() => () => void dispatch(clearAuthError()), []);

  const handleLogin = () => {
    const newErrors = { email: validateEmail(email), password: validatePassword(password) };
    setErrors(newErrors);
    if (newErrors.email || newErrors.password) return;
    // Đăng nhập thành công -> state.auth.user có giá trị -> navigator tự chuyển sang màn chính
    dispatch(login({ email, password }));
  };

  const fillDemo = () => {
    setEmail("demo@elearning.com");
    setPassword("123456");
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 24, paddingTop: insets.top + 24 }}
        keyboardShouldPersistTaps="handled"
        style={{ backgroundColor: colors.white }}
      >
        {/* Responsive: form rộng tối đa 480px và nằm giữa trên tablet */}
        <YStack w="100%" maxW={formMaxWidth} self="center" gap="$4">
          <Animated.View entering={FadeInUp.duration(500)}>
            <YStack items="center" gap="$2" mb="$4">
              <Text style={{ fontSize: 56, lineHeight: 64 }}>🎓</Text>
              <H2 color={colors.text} fontWeight="800">
                Welcome back!
              </H2>
              <Paragraph color={colors.muted}>Log in to continue learning</Paragraph>
            </YStack>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(150).duration(500)}>
            <YStack gap="$3">
              <FormField
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                keyboardType="email-address"
                error={errors.email}
              />
              <FormField
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="••••••"
                secure
                error={errors.password}
              />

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
                onPress={handleLogin}
                icon={loading ? <Spinner color={colors.white} /> : undefined}
              >
                {loading ? "Logging in..." : "Log in"}
              </Button>

              <Button variant="quiet" color={colors.primary} onPress={fillDemo}>
                Use demo account
              </Button>
            </YStack>
          </Animated.View>

          <XStack justify="center" gap="$2" mt="$2">
            <Paragraph color={colors.muted}>Don't have an account?</Paragraph>
            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Paragraph color={colors.primary} fontWeight="700">
                Sign up
              </Paragraph>
            </TouchableOpacity>
          </XStack>
        </YStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
