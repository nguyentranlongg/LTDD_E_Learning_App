import { Action, configureStore, ThunkAction } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import authReducer from "./authSlice";
import courseReducer from "./courseSlice";
import chatReducer from "./chatSlice";

// Redux store gồm 3 slice:
// - auth:    user đang đăng nhập (kèm giỏ hàng, yêu thích, tiến độ học)
// - courses: danh sách khóa học lấy từ API
// - chat:    lịch sử chat với trợ lý AI
export const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: courseReducer,
    chat: chatReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<R = unknown> = ThunkAction<R, RootState, unknown, Action>;

// Hook có sẵn kiểu, dùng thay cho useDispatch/useSelector
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
