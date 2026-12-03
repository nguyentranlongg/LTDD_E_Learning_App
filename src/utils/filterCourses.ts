import { Course } from "../types";
import { CourseSort } from "../navigation/types";
import { finalPrice } from "./course";

// Lọc + sắp xếp danh sách khóa học (dùng cho Search và CourseList)
export function filterCourses(
  courses: Course[],
  { query = "", category = null, sort = "popular" }: { query?: string; category?: string | null; sort?: CourseSort }
): Course[] {
  const q = query.trim().toLowerCase();
  let result = courses.filter((c) => {
    const matchQuery =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);
    const matchCategory = !category || c.category === category;
    return matchQuery && matchCategory;
  });

  result = [...result].sort((a, b) => {
    switch (sort) {
      case "rating":
        return b.rating - a.rating;
      case "price":
        return finalPrice(a) - finalPrice(b);
      case "bestseller":
        return Number(b.isBestSeller) - Number(a.isBestSeller) || b.students - a.students;
      default:
        return b.students - a.students;
    }
  });
  return result;
}
