import { useState } from "react";
import { Image, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeOutLeft, LinearTransition } from "react-native-reanimated";
import { Button, Paragraph, Separator, Spinner, XStack, YStack } from "tamagui";
import ScreenHeader from "../components/common/ScreenHeader";
import { EmptyView } from "../components/common/ScreenState";
import { useAppDispatch, useAppSelector } from "../store";
import { selectCartCourses } from "../store/selectors";
import { checkout, removeFromCart } from "../store/userActions";
import { updateUser } from "../store/authSlice";
import { finalPrice, formatPrice } from "../utils/course";
import { getImageSource } from "../utils/image";
import { useResponsive } from "../hooks/useResponsive";
import { RootScreenProps } from "../navigation/types";
import { colors } from "../theme/colors";

const PAYMENT_METHODS = [
  { id: "card", label: "Credit card", icon: "card-outline" as const },
  { id: "momo", label: "MoMo", icon: "wallet-outline" as const },
  { id: "bank", label: "Bank transfer", icon: "business-outline" as const },
];

export default function CartScreen({ navigation }: RootScreenProps<"Cart">) {
  const dispatch = useAppDispatch();
  const courses = useAppSelector(selectCartCourses);
  const insets = useSafeAreaInsets();
  const { width } = useResponsive();
  const [method, setMethod] = useState("card");
  const [paying, setPaying] = useState(false);

  const subtotal = courses.reduce((sum, c) => sum + c.price, 0);
  const total = courses.reduce((sum, c) => sum + finalPrice(c), 0);
  const wide = width >= 800; // màn rộng: danh sách bên trái, tổng tiền bên phải

  const handleCheckout = async () => {
    setPaying(true);
    // Giả lập thời gian xử lý thanh toán
    await new Promise((r) => setTimeout(r, 800));
    const count = courses.length;
    const result = await dispatch(checkout());
    setPaying(false);
    if (result && updateUser.fulfilled.match(result as any)) {
      navigation.replace("PaymentSuccess", { count });
    }
  };

  if (courses.length === 0) {
    return (
      <YStack flex={1} bg={colors.white}>
        <ScreenHeader title="My cart" />
        <EmptyView
          icon="🛒"
          title="Your cart is empty"
          message="Find a course you like and add it to your cart."
          actionLabel="Explore courses"
          onAction={() => navigation.navigate("Main", { screen: "SearchTab" })}
        />
      </YStack>
    );
  }

  const summary = (
    <YStack gap="$3" p="$4" rounded="$6" bg={colors.white} borderWidth={1} borderColor={colors.border} w={wide ? 340 : "100%"}>
      <Paragraph fontWeight="700" fontSize={16} color={colors.text}>
        Payment method
      </Paragraph>
      {PAYMENT_METHODS.map((m) => (
        <TouchableOpacity key={m.id} onPress={() => setMethod(m.id)}>
          <XStack
            items="center"
            gap="$3"
            p="$3"
            rounded="$4"
            borderWidth={1.5}
            borderColor={method === m.id ? colors.primary : colors.border}
            bg={method === m.id ? "#E0F7FA" : colors.white}
          >
            <Ionicons name={m.icon} size={20} color={colors.primary} />
            <Paragraph flex={1} color={colors.text}>
              {m.label}
            </Paragraph>
            <Ionicons
              name={method === m.id ? "radio-button-on" : "radio-button-off"}
              size={20}
              color={method === m.id ? colors.primary : colors.muted}
            />
          </XStack>
        </TouchableOpacity>
      ))}
      <Separator borderColor={colors.border} />
      <XStack justify="space-between">
        <Paragraph color={colors.muted}>Subtotal</Paragraph>
        <Paragraph color={colors.text}>${subtotal}</Paragraph>
      </XStack>
      <XStack justify="space-between">
        <Paragraph color={colors.muted}>Discount</Paragraph>
        <Paragraph color={colors.success}>-${subtotal - total}</Paragraph>
      </XStack>
      <XStack justify="space-between">
        <Paragraph fontWeight="800" fontSize={18} color={colors.text}>
          Total
        </Paragraph>
        <Paragraph fontWeight="800" fontSize={18} color={colors.primary}>
          {formatPrice(total)}
        </Paragraph>
      </XStack>
      <Button
        bg={colors.primary}
        color={colors.white}
        fontWeight="700"
        disabled={paying}
        icon={paying ? <Spinner color={colors.white} /> : undefined}
        onPress={handleCheckout}
      >
        {paying ? "Processing..." : `Pay ${formatPrice(total)}`}
      </Button>
    </YStack>
  );

  return (
    <YStack flex={1} bg={colors.background}>
      <ScreenHeader title={`My cart (${courses.length})`} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 16 }}>
        <XStack gap="$4" flexDirection={wide ? "row" : "column"} items="flex-start" w="100%" maxW={1100} self="center">
          <YStack flex={wide ? 1 : undefined} w={wide ? undefined : "100%"} gap="$3">
            {courses.map((c) => (
              // exiting: khi xóa khỏi giỏ, thẻ trượt sang trái và biến mất
              <Animated.View key={c.id} exiting={FadeOutLeft} layout={LinearTransition}>
                <TouchableOpacity onPress={() => navigation.navigate("CourseDetail", { courseId: c.id })}>
                  <XStack gap="$3" p="$3" rounded="$6" bg={colors.white} items="center">
                    <Image source={getImageSource(c.image)} style={{ width: 72, height: 72, borderRadius: 10 }} />
                    <YStack flex={1} gap="$1">
                      <Paragraph fontWeight="700" color={colors.text} numberOfLines={2}>
                        {c.title}
                      </Paragraph>
                      <Paragraph fontSize={12} color={colors.muted}>
                        {c.instructor}
                      </Paragraph>
                      <XStack gap="$2" items="center">
                        <Paragraph fontWeight="700" color={colors.primary}>
                          {formatPrice(finalPrice(c))}
                        </Paragraph>
                        {c.discount > 0 && (
                          <Paragraph fontSize={12} color={colors.muted} textDecorationLine="line-through">
                            ${c.price}
                          </Paragraph>
                        )}
                      </XStack>
                    </YStack>
                    <TouchableOpacity onPress={() => dispatch(removeFromCart(c.id))} hitSlop={10}>
                      <Ionicons name="trash-outline" size={22} color={colors.danger} />
                    </TouchableOpacity>
                  </XStack>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </YStack>
          {summary}
        </XStack>
      </ScrollView>
    </YStack>
  );
}
