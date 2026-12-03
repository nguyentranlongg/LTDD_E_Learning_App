import axios from "axios";
import { API_URL } from "../config/env";

// Một instance Axios dùng chung: cấu hình baseURL + timeout 1 lần,
// mọi file API khác chỉ cần gọi apiClient.get("/courses")...
export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// Interceptor response: chuyển mọi lỗi về một câu thông báo dễ đọc,
// để màn hình chỉ cần hiển thị error.message.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = "Network error, please try again.";
    if (!API_URL) {
      message = "API URL is missing. Set EXPO_PUBLIC_API_URL in your .env file.";
    } else if (error.response) {
      message = `Server error ${error.response.status}`;
    } else if (error.code === "ECONNABORTED") {
      message = "Request timed out.";
    }
    return Promise.reject(new Error(message));
  }
);
