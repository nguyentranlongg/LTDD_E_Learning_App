import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Course, Review } from "../types";
import { getCourses, saveCourse } from "../api/courseApi";

interface CourseState {
  items: Course[];
  loading: boolean;
  error: string | null;
}

const initialState: CourseState = { items: [], loading: false, error: null };

// Thunk gọi API lấy danh sách khóa học
export const fetchCourses = createAsyncThunk<Course[], void, { rejectValue: string }>(
  "courses/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await getCourses();
    } catch (e: any) {
      return rejectWithValue(e.message);
    }
  }
);

// Thêm đánh giá: gắn review mới vào khóa học, tính lại điểm trung bình rồi PUT lên API
export const addReview = createAsyncThunk<
  Course,
  { courseId: string; review: Omit<Review, "id"> },
  { state: { courses: CourseState }; rejectValue: string }
>("courses/addReview", async ({ courseId, review }, { getState, rejectWithValue }) => {
  const course = getState().courses.items.find((c) => c.id === courseId);
  if (!course) return rejectWithValue("Course not found");
  const reviews = [{ ...review, id: `r${Date.now()}` }, ...course.reviews];
  const total = course.rating * course.reviewCount + review.rating;
  const reviewCount = course.reviewCount + 1;
  try {
    return await saveCourse({
      ...course,
      reviews,
      reviewCount,
      rating: Math.round((total / reviewCount) * 10) / 10,
    });
  } catch (e: any) {
    return rejectWithValue(e.message);
  }
});

const courseSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Could not load courses";
      })
      .addCase(addReview.fulfilled, (state, action) => {
        const i = state.items.findIndex((c) => c.id === action.payload.id);
        if (i >= 0) state.items[i] = action.payload;
      });
  },
});

export default courseSlice.reducer;
