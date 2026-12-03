import { ReactNode } from "react";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { H4, XStack } from "tamagui";
import { colors } from "../../theme/colors";

// Thanh tiêu đề dùng chung cho các màn con: nút quay lại + tiêu đề + nút bên phải (tùy chọn)
export default function ScreenHeader({
  title,
  right,
  showBack = true,
}: {
  title: string;
  right?: ReactNode;
  showBack?: boolean;
}) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  return (
    <XStack
      items="center"
      gap="$3"
      px="$4"
      pb="$3"
      pt={insets.top + 12}
      bg={colors.white}
      borderBottomWidth={1}
      borderColor={colors.border}
    >
      {showBack && (
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
      )}
      <H4 flex={1} color={colors.text} numberOfLines={1} fontWeight="700">
        {title}
      </H4>
      {right}
    </XStack>
  );
}
