import { apiClient } from "./client";
import { User } from "../types";

// MockAPI hỗ trợ lọc theo field: GET /users?email=abc
// (lọc dạng "chứa chuỗi", nên phía app phải so sánh lại chính xác)
export async function findUserByEmail(email: string): Promise<User | undefined> {
  try {
    const res = await apiClient.get<User[]>("/users", { params: { email } });
    return res.data.find((u) => u.email.toLowerCase() === email.toLowerCase());
  } catch (e: any) {
    // MockAPI trả 404 khi không có kết quả nào
    if (e.message?.includes("404")) return undefined;
    throw e;
  }
}

export async function getUserById(id: string): Promise<User> {
  const res = await apiClient.get<User>(`/users/${id}`);
  return res.data;
}

// POST /users -> tạo tài khoản mới (MockAPI tự sinh id)
export async function createUser(data: Omit<User, "id">): Promise<User> {
  const res = await apiClient.post<User>("/users", data);
  return res.data;
}

// PUT /users/:id -> cập nhật toàn bộ user (giỏ hàng, yêu thích, tiến độ học...)
export async function saveUser(user: User): Promise<User> {
  const res = await apiClient.put<User>(`/users/${user.id}`, user);
  return res.data;
}
