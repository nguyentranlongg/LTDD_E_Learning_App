import { apiClient } from "./client";
import { Course } from "../types";

// GET /courses -> danh sách khóa học
export async function getCourses(): Promise<Course[]> {
  const res = await apiClient.get<Course[]>("/courses");
  return res.data;
}

// GET /courses/:id -> chi tiết 1 khóa học
export async function getCourseById(id: string): Promise<Course> {
  const res = await apiClient.get<Course>(`/courses/${id}`);
  return res.data;
}

// PUT /courses/:id -> cập nhật khóa học (dùng khi thêm đánh giá)
export async function saveCourse(course: Course): Promise<Course> {
  const res = await apiClient.put<Course>(`/courses/${course.id}`, course);
  return res.data;
}
