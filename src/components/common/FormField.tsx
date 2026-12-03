import { useState } from "react";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Input, Label, Paragraph, XStack, YStack } from "tamagui";
import { colors } from "../../theme/colors";

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  error?: string;
  secure?: boolean; // ô mật khẩu: có nút ẩn/hiện
  keyboardType?: "default" | "email-address";
  editable?: boolean;
}

// Ô nhập liệu Tamagui: nhãn + input + dòng báo lỗi
export default function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secure,
  keyboardType = "default",
  editable = true,
}: FormFieldProps) {
  const [hidden, setHidden] = useState(true);

  return (
    <YStack gap="$1">
      <Label color={colors.text} fontWeight="600">
        {label}
      </Label>
      <XStack items="center">
        <Input
          flex={1}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          secureTextEntry={secure && hidden}
          keyboardType={keyboardType}
          autoCapitalize={keyboardType === "email-address" || secure ? "none" : "sentences"}
          readOnly={!editable}
          bg={editable ? colors.white : colors.background}
          color={colors.text}
          borderColor={error ? colors.danger : "#DDDDDD"}
          pr={secure ? 44 : undefined}
        />
        {secure && (
          <TouchableOpacity onPress={() => setHidden(!hidden)} style={{ position: "absolute", right: 12 }}>
            <Ionicons name={hidden ? "eye-off-outline" : "eye-outline"} size={20} color={colors.muted} />
          </TouchableOpacity>
        )}
      </XStack>
      {error ? (
        <Paragraph color={colors.danger} fontSize={12}>
          {error}
        </Paragraph>
      ) : null}
    </YStack>
  );
}
