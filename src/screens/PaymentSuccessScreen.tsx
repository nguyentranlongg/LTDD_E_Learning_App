import { useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from "react-native-reanimated";
import { Button, H2, Paragraph, YStack } from "tamagui";
import { RootScreenProps } from "../navigation/types";
import { colors } from "../theme/colors";

export default function PaymentSuccessScreen({ route, navigation }: RootScreenProps<"PaymentSuccess">) {
  const { count } = route.params;
  const scale = useSharedValue(0);

  // Dấu tích "nảy" lên bằng spring
  useEffect(() => {
    scale.value = withDelay(150, withSpring(1, { damping: 8, stiffness: 120 }));
  }, []);

  const circleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <YStack flex={1} bg={colors.white} items="center" justify="center" p="$6" gap="$4">
      <Animated.View
        style={[
          { width: 120, height: 120, borderRadius: 60, backgroundColor: colors.success, alignItems: "center", justifyContent: "center" },
          circleStyle,
        ]}
      >
        <Ionicons name="checkmark" size={72} color="#fff" />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(400).duration(500)}>
        <YStack items="center" gap="$2" maxW={420}>
          <H2 color={colors.text} fontWeight="800" text="center">
            Payment successful!
          </H2>
          <Paragraph color={colors.muted} text="center" fontSize={16}>
            You have enrolled in {count} new course{count > 1 ? "s" : ""}. Let's start learning!
          </Paragraph>
        </YStack>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(600).duration(500)} style={{ width: "100%", maxWidth: 360, gap: 12 }}>
        <Button
          bg={colors.primary}
          color={colors.white}
          fontWeight="700"
          onPress={() => navigation.navigate("Main", { screen: "MyCourseTab" })}
        >
          Go to My Courses
        </Button>
        <Button variant="quiet" color={colors.primary} onPress={() => navigation.navigate("Main", { screen: "HomeTab" })}>
          Back to Home
        </Button>
      </Animated.View>
    </YStack>
  );
}
