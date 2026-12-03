// Biến môi trường đọc từ file .env (Expo tự nạp các biến bắt đầu bằng EXPO_PUBLIC_).
// Xem file .env.example để biết cần khai báo gì.

export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "";
export const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? "";
export const GEMINI_MODEL = process.env.EXPO_PUBLIC_GEMINI_MODEL || "gemini-2.5-flash";
