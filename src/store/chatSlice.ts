import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ChatMessage, Course } from "../types";
import { askGemini } from "../api/geminiApi";

interface ChatState {
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
}

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "model",
  text: "Hi! I'm your AI study assistant 🤖\nAsk me to explain a topic, make a study plan, or recommend a course.",
};

const initialState: ChatState = { messages: [WELCOME], loading: false, error: null };

type RootLike = { chat: ChatState; courses: { items: Course[] } };

// Gửi câu hỏi: lấy lịch sử chat + danh sách khóa học từ store rồi gọi Gemini
export const sendMessage = createAsyncThunk<
  string,
  { text: string; focusCourseId?: string },
  { state: RootLike; rejectValue: string }
>("chat/send", async ({ text, focusCourseId }, { getState, rejectWithValue }) => {
  const { chat, courses } = getState();
  // Bỏ tin chào mừng (không phải do AI trả lời thật), thêm câu hỏi mới vào cuối
  const history = [
    ...chat.messages.filter((m) => m.id !== WELCOME.id && !m.id.endsWith("-error")),
    { id: "new", role: "user" as const, text },
  ];
  const focusCourse = courses.items.find((c) => c.id === focusCourseId);
  try {
    return await askGemini(history, courses.items, focusCourse);
  } catch (e: any) {
    return rejectWithValue(e.message);
  }
});

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    clearChat() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.messages.push({ id: `${action.meta.requestId}-u`, role: "user", text: action.meta.arg.text });
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;
        state.messages.push({ id: `${action.meta.requestId}-m`, role: "model", text: action.payload });
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
        // Bỏ câu hỏi vừa gửi khỏi lịch sử để lần sau gửi lại không bị lặp
        state.messages = state.messages.filter((m) => m.id !== `${action.meta.requestId}-u`);
      });
  },
});

export const { clearChat } = chatSlice.actions;
export default chatSlice.reducer;
