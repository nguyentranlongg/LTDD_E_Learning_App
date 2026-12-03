// Kiểm tra dữ liệu form, trả về câu lỗi hoặc "" nếu hợp lệ

export function validateEmail(email: string): string {
  if (!email.trim()) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Email is not valid";
  return "";
}

export function validatePassword(password: string): string {
  if (!password) return "Password is required";
  if (password.length < 6) return "Password must have at least 6 characters";
  return "";
}

export function validateName(name: string): string {
  if (!name.trim()) return "Name is required";
  if (name.trim().length < 2) return "Name is too short";
  return "";
}
