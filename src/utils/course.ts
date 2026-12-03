import { Course, Enrollment } from "../types";

// Giá sau khi áp dụng giảm giá
export function finalPrice(course: Course): number {
  return Math.round(course.price * (1 - (course.discount || 0) / 100));
}

export function formatPrice(value: number): string {
  return value === 0 ? "Free" : `$${value}`;
}

// Tổng thời lượng khóa học, ví dụ "2 hrs 25 mins"
export function totalDuration(course: Course): string {
  const minutes = course.lessons.reduce((sum, l) => sum + l.duration, 0);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h} hrs ${m} mins` : `${m} mins`;
}

// % tiến độ = số bài đã học / tổng số bài
export function progressOf(course: Course, enrollment?: Enrollment): number {
  if (!enrollment || course.lessons.length === 0) return 0;
  const done = enrollment.completedLessons.filter((id) =>
    course.lessons.some((l) => l.id === id)
  ).length;
  return Math.round((done / course.lessons.length) * 100);
}

export const CATEGORIES = [
  { id: "business", name: "Business", icon: "📊", color: "#00BCD4" },
  { id: "design", name: "Design", icon: "🎨", color: "#9C27B0" },
  { id: "code", name: "Code", icon: "💻", color: "#E74C3C" },
  { id: "writing", name: "Writing", icon: "✍️", color: "#3F51B5" },
  { id: "movie", name: "Movie", icon: "🎬", color: "#8E44AD" },
  { id: "language", name: "Language", icon: "🌐", color: "#FF9800" },
];
