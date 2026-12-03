import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "./index";
import { progressOf } from "../utils/course";

// Selector: các hàm "đọc" dữ liệu từ store, có ghi nhớ (memoize) để không tính lại thừa

export const selectCourses = (s: RootState) => s.courses.items;
export const selectUser = (s: RootState) => s.auth.user;

export const selectCourseById = (id?: string) => (s: RootState) =>
  s.courses.items.find((c) => c.id === id);

export const selectCartCourses = createSelector([selectCourses, selectUser], (courses, user) =>
  courses.filter((c) => user?.cart.includes(c.id))
);

export const selectWishlistCourses = createSelector([selectCourses, selectUser], (courses, user) =>
  courses.filter((c) => user?.wishlist.includes(c.id))
);

// Khóa học đã đăng ký + % tiến độ
export const selectMyCourses = createSelector([selectCourses, selectUser], (courses, user) =>
  (user?.enrolled ?? [])
    .map((e) => {
      const course = courses.find((c) => c.id === e.courseId);
      return course ? { course, progress: progressOf(course, e) } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
);

// Danh sách giảng viên (lấy từ các khóa học, không trùng tên)
export const selectTeachers = createSelector([selectCourses], (courses) => {
  const map = new Map<string, { name: string; avatar: string; courses: number; rating: number; reviews: number }>();
  courses.forEach((c) => {
    const t = map.get(c.instructor) ?? { name: c.instructor, avatar: c.instructorAvatar, courses: 0, rating: 0, reviews: 0 };
    t.rating = (t.rating * t.courses + c.rating) / (t.courses + 1);
    t.courses += 1;
    t.reviews += c.reviewCount;
    map.set(c.instructor, t);
  });
  return Array.from(map.values()).sort((a, b) => b.reviews - a.reviews);
});
