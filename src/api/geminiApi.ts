import axios from "axios";
import { GEMINI_API_KEY, GEMINI_MODEL } from "../config/env";
import { ChatMessage, Course } from "../types";
import { finalPrice } from "../utils/course";

const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models";

// Tạo "system prompt": cho AI biết nó là trợ lý học tập và danh sách khóa học thật của app,
// nhờ vậy AI có thể gợi ý đúng khóa học đang bán.
function buildSystemPrompt(courses: Course[], focusCourse?: Course): string {
  const catalog = courses
    .map((c) => `- ${c.title} (${c.category}, ${c.level}, $${finalPrice(c)}, ${c.lessons.length} lessons, by ${c.instructor})`)
    .join("\n");

  let prompt =
    "You are a friendly study assistant inside an e-learning mobile app. " +
    "Answer in the same language the user writes in (Vietnamese or English). " +
    "Keep answers short (under 150 words), use simple bullet points when helpful, and do not use markdown headings. " +
    "When recommending courses, only recommend courses from this catalog:\n" +
    catalog;

  if (focusCourse) {
    prompt +=
      `\n\nThe user is currently studying "${focusCourse.title}". ` +
      `Its lessons are: ${focusCourse.lessons.map((l) => l.title).join("; ")}. ` +
      "Help them understand these topics.";
  }
  return prompt;
}

// Gọi Gemini REST API bằng Axios.
// history: toàn bộ đoạn chat để AI nhớ ngữ cảnh.
export async function askGemini(
  history: ChatMessage[],
  courses: Course[],
  focusCourse?: Course
): Promise<string> {
  if (!GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing. Set EXPO_PUBLIC_GEMINI_API_KEY in your .env file.");
  }

  try {
    const res = await axios.post(
      `${GEMINI_URL}/${GEMINI_MODEL}:generateContent`,
      {
        systemInstruction: { parts: [{ text: buildSystemPrompt(courses, focusCourse) }] },
        contents: history.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
        generationConfig: { temperature: 0.7 },
      },
      {
        headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
        timeout: 30000,
      }
    );
    const parts = res.data?.candidates?.[0]?.content?.parts ?? [];
    const text = parts.map((p: { text?: string }) => p.text ?? "").join("").trim();
    return text || "Sorry, I could not answer that. Please try asking another way.";
  } catch (e: any) {
    const apiMessage = e.response?.data?.error?.message;
    throw new Error(apiMessage ? `AI error: ${apiMessage}` : "Could not reach the AI service.");
  }
}
