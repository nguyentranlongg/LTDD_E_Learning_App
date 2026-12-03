// Kiểu dữ liệu dùng chung cho toàn app.
// Dữ liệu được lưu trên MockAPI với 2 resource: "courses" và "users".

export interface Lesson {
  id: string;
  title: string;
  duration: number; // phút
  content: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorAvatar: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  discount: number; // phần trăm giảm giá, 0 = không giảm
  rating: number;
  reviewCount: number;
  students: number;
  image: string; // key ảnh local (xem utils/image.ts) hoặc URL
  isBestSeller: boolean;
  description: string;
  lessons: Lesson[];
  reviews: Review[];
}

// Một khóa học mà user đã đăng ký (mua)
export interface Enrollment {
  courseId: string;
  completedLessons: string[]; // id các bài đã học xong
  enrolledAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // MockAPI không có auth thật, chỉ dùng cho demo
  avatar: string;
  role: string;
  wishlist: string[]; // id khóa học yêu thích
  cart: string[]; // id khóa học trong giỏ
  enrolled: Enrollment[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
}
