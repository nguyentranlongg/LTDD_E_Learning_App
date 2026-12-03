import { useEffect, useRef, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, TouchableOpacity } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { Button, H4, Input, Paragraph, XStack, YStack } from "tamagui";
import { useAppDispatch, useAppSelector } from "../store";
import { clearChat, sendMessage } from "../store/chatSlice";
import { selectCourseById } from "../store/selectors";
import { TabParamList } from "../navigation/types";
import { ChatMessage } from "../types";
import { colors } from "../theme/colors";

const SUGGESTIONS = [
  "Recommend a course for a beginner in design",
  "Make me a 1-week study plan",
  "Giải thích UX là gì?",
  "Which course is best to learn Python?",
];

// Ba chấm nhấp nháy khi AI đang trả lời
function TypingDot({ delay }: { delay: number }) {
  const opacity = useSharedValue(0.3);
  useEffect(() => {
    opacity.value = withDelay(delay, withRepeat(withSequence(withTiming(1, { duration: 300 }), withTiming(0.3, { duration: 300 })), -1));
  }, []);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={[{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.muted }, style]} />;
}

function Bubble({ message }: { message: ChatMessage }) {
  const mine = message.role === "user";
  return (
    <Animated.View entering={FadeInUp.duration(300)} style={{ alignItems: mine ? "flex-end" : "flex-start", marginVertical: 4 }}>
      <YStack
        maxW="85%"
        px="$3"
        py="$2"
        rounded="$6"
        bg={mine ? colors.primary : colors.white}
        borderWidth={mine ? 0 : 1}
        borderColor={colors.border}
      >
        <Paragraph color={mine ? colors.white : colors.text} fontSize={15}>
          {message.text}
        </Paragraph>
      </YStack>
    </Animated.View>
  );
}

export default function AIChatScreen() {
  const route = useRoute<RouteProp<TabParamList, "AssistantTab">>();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const { messages, loading, error } = useAppSelector((s) => s.chat);
  const focusCourseId = route.params?.courseId;
  const focusCourse = useAppSelector(selectCourseById(focusCourseId));
  const [text, setText] = useState("");
  const listRef = useRef<FlatList>(null);

  // Tự cuộn xuống tin nhắn mới nhất
  useEffect(() => {
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages.length, loading]);

  const send = (value: string) => {
    const question = value.trim();
    if (!question || loading) return;
    setText("");
    dispatch(sendMessage({ text: question, focusCourseId }));
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      <XStack items="center" gap="$3" px="$4" pt={insets.top + 12} pb="$3" bg={colors.white} borderBottomWidth={1} borderColor={colors.border}>
        <YStack w={40} h={40} rounded={20} bg="#E0F7FA" items="center" justify="center">
          <Ionicons name="sparkles" size={22} color={colors.primary} />
        </YStack>
        <YStack flex={1}>
          <H4 color={colors.text} fontWeight="700">
            AI Study Assistant
          </H4>
          <Paragraph fontSize={12} color={colors.muted} numberOfLines={1}>
            {focusCourse ? `Helping with: ${focusCourse.title}` : "Powered by Google Gemini"}
          </Paragraph>
        </YStack>
        <TouchableOpacity onPress={() => dispatch(clearChat())} hitSlop={10}>
          <Ionicons name="refresh" size={22} color={colors.muted} />
        </TouchableOpacity>
      </XStack>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <Bubble message={item} />}
        contentContainerStyle={{ padding: 16, width: "100%", maxWidth: 800, alignSelf: "center" }}
        ListFooterComponent={
          <YStack>
            {loading && (
              <XStack gap="$1.5" p="$3" bg={colors.white} rounded="$6" self="flex-start" borderWidth={1} borderColor={colors.border}>
                <TypingDot delay={0} />
                <TypingDot delay={150} />
                <TypingDot delay={300} />
              </XStack>
            )}
            {error && (
              <YStack bg="#FDEDEC" p="$3" rounded="$4" mt="$2">
                <Paragraph color={colors.danger}>{error}</Paragraph>
              </YStack>
            )}
            {/* Gợi ý câu hỏi khi mới mở chat */}
            {messages.length <= 1 && !loading && (
              <XStack flexWrap="wrap" gap="$2" mt="$3">
                {(focusCourse
                  ? [`Summarize the course "${focusCourse.title}"`, "Quiz me with 3 questions", ...SUGGESTIONS.slice(1, 2)]
                  : SUGGESTIONS
                ).map((s) => (
                  <Button key={s} size="sm" rounded="$10" bg={colors.white} borderColor={colors.primary} borderWidth={1} color={colors.primary} onPress={() => send(s)}>
                    {s}
                  </Button>
                ))}
              </XStack>
            )}
          </YStack>
        }
      />

      <XStack gap="$2" px="$3" pt="$2" pb="$3" bg={colors.white} borderTopWidth={1} borderColor={colors.border} items="center">
        <Input
          flex={1}
          value={text}
          onChangeText={setText}
          placeholder="Ask anything about your studies..."
          placeholderTextColor={colors.muted}
          bg={colors.background}
          color={colors.text}
          borderWidth={0}
          onSubmitEditing={() => send(text)}
          returnKeyType="send"
        />
        <TouchableOpacity onPress={() => send(text)} disabled={!text.trim() || loading}>
          <YStack w={44} h={44} rounded={22} items="center" justify="center" bg={text.trim() && !loading ? colors.primary : "#B2EBF2"}>
            <Ionicons name="send" size={20} color="#fff" />
          </YStack>
        </TouchableOpacity>
      </XStack>
    </KeyboardAvoidingView>
  );
}
