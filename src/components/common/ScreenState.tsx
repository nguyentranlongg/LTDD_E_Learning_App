import { Text } from "react-native";
import { Button, Paragraph, Spinner, YStack } from "tamagui";
import { colors } from "../../theme/colors";

// Các trạng thái màn hình dùng chung: đang tải / lỗi / rỗng (viết bằng Tamagui)

export function LoadingView({ message = "Loading..." }: { message?: string }) {
  return (
    <YStack flex={1} items="center" justify="center" gap="$3" p="$6" bg={colors.white}>
      <Spinner size="large" color={colors.primary} />
      <Paragraph color={colors.muted}>{message}</Paragraph>
    </YStack>
  );
}

export function ErrorView({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <YStack flex={1} items="center" justify="center" gap="$3" p="$6" bg={colors.white}>
      <Text style={{ fontSize: 40, lineHeight: 48 }}>⚠️</Text>
      <Paragraph color={colors.text} text="center">
        {message}
      </Paragraph>
      {onRetry && (
        <Button bg={colors.primary} color={colors.white} onPress={onRetry}>
          Try again
        </Button>
      )}
    </YStack>
  );
}

export function EmptyView({
  icon = "📭",
  title,
  message,
  actionLabel,
  onAction,
}: {
  icon?: string;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <YStack items="center" justify="center" gap="$2" p="$8">
      <Text style={{ fontSize: 48, lineHeight: 56 }}>{icon}</Text>
      <Paragraph fontSize={18} fontWeight="700" color={colors.text}>
        {title}
      </Paragraph>
      {message && (
        <Paragraph color={colors.muted} text="center">
          {message}
        </Paragraph>
      )}
      {actionLabel && onAction && (
        <Button mt="$3" bg={colors.primary} color={colors.white} onPress={onAction}>
          {actionLabel}
        </Button>
      )}
    </YStack>
  );
}
