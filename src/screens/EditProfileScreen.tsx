import { useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from "react-native";
import { Button, Paragraph, Spinner, XStack, YStack } from "tamagui";
import ScreenHeader from "../components/common/ScreenHeader";
import FormField from "../components/common/FormField";
import { useAppDispatch, useAppSelector } from "../store";
import { updateUser } from "../store/authSlice";
import { getImageSource } from "../utils/image";
import { validateName, validatePassword } from "../utils/validate";
import { useResponsive } from "../hooks/useResponsive";
import { RootScreenProps } from "../navigation/types";
import { colors } from "../theme/colors";

// Ảnh đại diện có sẵn để chọn (key trong utils/image.ts)
const AVATARS = ["professional-woman-portrait", "teacher-avatar", "digital-portrait", "promo-person"];

export default function EditProfileScreen({ navigation }: RootScreenProps<"EditProfile">) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user)!;
  const { formMaxWidth } = useResponsive();

  const [name, setName] = useState(user.name);
  const [role, setRole] = useState(user.role);
  const [avatar, setAvatar] = useState(user.avatar);
  const [newPassword, setNewPassword] = useState("");
  const [errors, setErrors] = useState({ name: "", password: "" });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    const newErrors = {
      name: validateName(name),
      password: newPassword ? validatePassword(newPassword) : "",
    };
    setErrors(newErrors);
    if (newErrors.name || newErrors.password) return;

    setSaving(true);
    const result = await dispatch(
      updateUser({
        name: name.trim(),
        role: role.trim() || "Student",
        avatar,
        ...(newPassword ? { password: newPassword } : {}),
      })
    );
    setSaving(false);

    if (updateUser.fulfilled.match(result)) {
      navigation.goBack();
    } else {
      Alert.alert("Error", result.payload ?? "Could not save profile");
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.white }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScreenHeader title="Edit profile" />
      <ScrollView contentContainerStyle={{ padding: 24 }} keyboardShouldPersistTaps="handled">
        <YStack w="100%" maxW={formMaxWidth} self="center" gap="$4">
          <YStack items="center" gap="$3">
            <Image source={getImageSource(avatar)} style={{ width: 110, height: 110, borderRadius: 55 }} />
            <Paragraph color={colors.muted}>Choose an avatar</Paragraph>
            <XStack gap="$3">
              {AVATARS.map((a) => (
                <TouchableOpacity key={a} onPress={() => setAvatar(a)}>
                  <Image
                    source={getImageSource(a)}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 26,
                      borderWidth: 3,
                      borderColor: avatar === a ? colors.primary : "transparent",
                    }}
                  />
                </TouchableOpacity>
              ))}
            </XStack>
          </YStack>

          <FormField label="Full name" value={name} onChangeText={setName} error={errors.name} />
          <FormField label="Title / role" value={role} onChangeText={setRole} placeholder="e.g. UX/UI Designer" />
          <FormField label="Email" value={user.email} onChangeText={() => {}} editable={false} />
          <FormField
            label="New password (optional)"
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="Leave empty to keep current password"
            secure
            error={errors.password}
          />

          <Button
            mt="$2"
            bg={colors.primary}
            color={colors.white}
            fontWeight="700"
            disabled={saving}
            icon={saving ? <Spinner color={colors.white} /> : undefined}
            onPress={handleSave}
          >
            {saving ? "Saving..." : "Save changes"}
          </Button>
        </YStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
