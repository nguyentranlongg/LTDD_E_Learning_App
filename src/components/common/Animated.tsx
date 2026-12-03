import { useEffect, ReactNode } from "react";
import { StyleProp, ViewStyle, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { colors } from "../../theme/colors";

// Các animation cơ bản dùng Reanimated

// 1. Phần tử xuất hiện trượt từ dưới lên, mỗi phần tử trễ hơn một chút (hiệu ứng "so le")
export function FadeInItem({
  index = 0,
  children,
  style,
}: {
  index?: number;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 10) * 60).duration(400)} style={style}>
      {children}
    </Animated.View>
  );
}

// 2. Nút trái tim: bấm vào thì phóng to rồi nảy về (spring)
export function HeartButton({
  active,
  onPress,
  size = 24,
  inactiveColor = colors.muted,
}: {
  active: boolean;
  onPress: () => void;
  size?: number;
  inactiveColor?: string;
}) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePress = () => {
    scale.value = withSequence(withTiming(1.4, { duration: 120 }), withSpring(1));
    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} hitSlop={10}>
      <Animated.View style={animatedStyle}>
        <Ionicons name={active ? "heart" : "heart-outline"} size={size} color={active ? colors.danger : inactiveColor} />
      </Animated.View>
    </TouchableOpacity>
  );
}

// 3. Thanh tiến độ: chiều rộng chạy mượt tới giá trị mới
export function ProgressBar({ progress, height = 6 }: { progress: number; height?: number }) {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(progress, { duration: 700 });
  }, [progress]);

  const fillStyle = useAnimatedStyle(() => ({ width: `${width.value}%` }));

  return (
    <Animated.View style={{ height, backgroundColor: "#E5E5E5", borderRadius: height / 2, overflow: "hidden" }}>
      <Animated.View style={[{ height: "100%", backgroundColor: colors.primary, borderRadius: height / 2 }, fillStyle]} />
    </Animated.View>
  );
}
