import { useRef, useState } from "react";
import { FlatList, Image, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { Button, H2, Paragraph, XStack, YStack } from "tamagui";
import { useResponsive } from "../../hooks/useResponsive";
import { RootScreenProps } from "../../navigation/types";
import { colors } from "../../theme/colors";

const SLIDES = [
  {
    id: "1",
    title: "Learn anything, anytime",
    text: "Hundreds of courses about design, code, business and languages.",
    image: require("../../../assets/ux-foundation-course.jpg"),
  },
  {
    id: "2",
    title: "Track your progress",
    text: "Mark lessons as done and see how far you have come.",
    image: require("../../../assets/workspace-with-keyboard-and-laptop.png"),
  },
  {
    id: "3",
    title: "Study with AI",
    text: "Ask the AI assistant to explain lessons and recommend courses.",
    image: require("../../../assets/boost-career-banner.jpg"),
  },
];

// Một chấm chỉ trang: chấm của trang hiện tại kéo dài ra theo vị trí cuộn
function Dot({ index, scrollX, width }: { index: number; scrollX: SharedValue<number>; width: number }) {
  const style = useAnimatedStyle(() => {
    const input = [(index - 1) * width, index * width, (index + 1) * width];
    return {
      width: interpolate(scrollX.value, input, [8, 24, 8], Extrapolation.CLAMP),
      opacity: interpolate(scrollX.value, input, [0.4, 1, 0.4], Extrapolation.CLAMP),
    };
  });
  return <Animated.View style={[{ height: 8, borderRadius: 4, backgroundColor: colors.primary }, style]} />;
}

export default function OnboardingScreen({ navigation }: RootScreenProps<"Onboarding">) {
  const { width, height, isLandscape } = useResponsive();
  const insets = useSafeAreaInsets();
  const scrollX = useSharedValue(0);
  const listRef = useRef<FlatList>(null);
  const [page, setPage] = useState(0);

  // Cập nhật vị trí cuộn trên UI thread để animation mượt
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.value = e.contentOffset.x;
  });

  const next = () => {
    if (page < SLIDES.length - 1) {
      listRef.current?.scrollToOffset({ offset: (page + 1) * width, animated: true });
      // Cuộn bằng code không phát sự kiện onMomentumScrollEnd, nên tự cập nhật trang
      setPage(page + 1);
    } else {
      navigation.replace("Login");
    }
  };

  const imageSize = isLandscape ? height * 0.45 : Math.min(width * 0.75, 420);

  return (
    <YStack flex={1} bg={colors.white} pt={insets.top} pb={insets.bottom + 16}>
      <XStack justify="flex-end" px="$4" py="$2">
        <Button variant="quiet" color={colors.muted} onPress={() => navigation.replace("Login")}>
          Skip
        </Button>
      </XStack>

      <Animated.FlatList
        ref={listRef as any}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(s) => s.id}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={{ width, alignItems: "center", justifyContent: "center", paddingHorizontal: 32 }}>
            <XStack items="center" gap="$6" flexDirection={isLandscape ? "row" : "column"}>
              <Image
                source={item.image}
                style={{ width: imageSize, height: imageSize * 0.8, borderRadius: 24 }}
                resizeMode="cover"
              />
              <YStack items="center" gap="$2" maxW={420}>
                <H2 color={colors.text} fontWeight="800" text="center">
                  {item.title}
                </H2>
                <Paragraph color={colors.muted} text="center" fontSize={16}>
                  {item.text}
                </Paragraph>
              </YStack>
            </XStack>
          </View>
        )}
      />

      <XStack justify="center" gap="$2" my="$4">
        {SLIDES.map((s, i) => (
          <Dot key={s.id} index={i} scrollX={scrollX} width={width} />
        ))}
      </XStack>

      <YStack px="$6" w="100%" maxW={480} self="center">
        <Button bg={colors.primary} color={colors.white} fontWeight="700" onPress={next}>
          {page === SLIDES.length - 1 ? "Get started" : "Next"}
        </Button>
      </YStack>
    </YStack>
  );
}
