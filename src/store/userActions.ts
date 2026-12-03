import { AppThunk } from "./index";
import { updateUser } from "./authSlice";

// Các hành động của user. Mỗi hàm tính ra phần dữ liệu thay đổi
// rồi gọi updateUser để lưu lên API (PUT /users/:id).

export const toggleWishlist =
  (courseId: string): AppThunk =>
  (dispatch, getState) => {
    const user = getState().auth.user;
    if (!user) return;
    const wishlist = user.wishlist.includes(courseId)
      ? user.wishlist.filter((id) => id !== courseId)
      : [...user.wishlist, courseId];
    return dispatch(updateUser({ wishlist }));
  };

export const addToCart =
  (courseId: string): AppThunk =>
  (dispatch, getState) => {
    const user = getState().auth.user;
    if (!user || user.cart.includes(courseId)) return;
    if (user.enrolled.some((e) => e.courseId === courseId)) return;
    return dispatch(updateUser({ cart: [...user.cart, courseId] }));
  };

export const removeFromCart =
  (courseId: string): AppThunk =>
  (dispatch, getState) => {
    const user = getState().auth.user;
    if (!user) return;
    return dispatch(updateUser({ cart: user.cart.filter((id) => id !== courseId) }));
  };

// Thanh toán: chuyển toàn bộ giỏ hàng sang danh sách khóa học đã đăng ký
export const checkout = (): AppThunk => (dispatch, getState) => {
  const user = getState().auth.user;
  if (!user || user.cart.length === 0) return;
  const now = new Date().toISOString();
  const newEnrollments = user.cart
    .filter((id) => !user.enrolled.some((e) => e.courseId === id))
    .map((courseId) => ({ courseId, completedLessons: [], enrolledAt: now }));
  return dispatch(
    updateUser({
      enrolled: [...user.enrolled, ...newEnrollments],
      cart: [],
      // khóa học đã mua thì bỏ khỏi danh sách yêu thích
      wishlist: user.wishlist.filter((id) => !user.cart.includes(id)),
    })
  );
};

// Đánh dấu / bỏ đánh dấu một bài học đã hoàn thành
export const toggleLessonComplete =
  (courseId: string, lessonId: string): AppThunk =>
  (dispatch, getState) => {
    const user = getState().auth.user;
    if (!user) return;
    const enrolled = user.enrolled.map((e) => {
      if (e.courseId !== courseId) return e;
      const done = e.completedLessons.includes(lessonId);
      return {
        ...e,
        completedLessons: done
          ? e.completedLessons.filter((id) => id !== lessonId)
          : [...e.completedLessons, lessonId],
      };
    });
    return dispatch(updateUser({ enrolled }));
  };
