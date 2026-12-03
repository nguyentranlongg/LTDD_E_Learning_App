import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "../types";
import { createUser, findUserByEmail, getUserById, saveUser } from "../api/userApi";

const SESSION_KEY = "session_user_id";

interface AuthState {
  user: User | null;
  restoring: boolean; // đang kiểm tra phiên đăng nhập cũ khi mở app
  loading: boolean; // đang login/register
  error: string | null;
  backup: User | null; // bản sao user trước khi cập nhật, để hoàn tác nếu lỗi
}

const initialState: AuthState = {
  user: null,
  restoring: true,
  loading: false,
  error: null,
  backup: null,
};

// Mở app: đọc id đã lưu trong AsyncStorage -> lấy lại user từ API
export const restoreSession = createAsyncThunk("auth/restore", async () => {
  const id = await AsyncStorage.getItem(SESSION_KEY);
  if (!id) return null;
  try {
    return await getUserById(id);
  } catch {
    await AsyncStorage.removeItem(SESSION_KEY);
    return null;
  }
});

export const login = createAsyncThunk<User, { email: string; password: string }, { rejectValue: string }>(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const user = await findUserByEmail(email.trim());
      if (!user || user.password !== password) {
        return rejectWithValue("Email or password is incorrect.");
      }
      await AsyncStorage.setItem(SESSION_KEY, user.id);
      return user;
    } catch (e: any) {
      return rejectWithValue(e.message);
    }
  }
);

export const register = createAsyncThunk<
  User,
  { name: string; email: string; password: string },
  { rejectValue: string }
>("auth/register", async ({ name, email, password }, { rejectWithValue }) => {
  try {
    const existing = await findUserByEmail(email.trim());
    if (existing) return rejectWithValue("This email is already registered.");
    const user = await createUser({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      avatar: "professional-woman-portrait",
      role: "Student",
      wishlist: [],
      cart: [],
      enrolled: [],
    });
    await AsyncStorage.setItem(SESSION_KEY, user.id);
    return user;
  } catch (e: any) {
    return rejectWithValue(e.message);
  }
});

export const logout = createAsyncThunk("auth/logout", async () => {
  await AsyncStorage.removeItem(SESSION_KEY);
});

// Cập nhật một phần thông tin user rồi PUT lên API.
// Dùng chung cho: sửa hồ sơ, yêu thích, giỏ hàng, thanh toán, tiến độ học.
export const updateUser = createAsyncThunk<User, Partial<User>, { state: { auth: AuthState }; rejectValue: string }>(
  "auth/updateUser",
  async (patch, { getState, rejectWithValue }) => {
    // Lúc này reducer "pending" đã gộp patch vào user, nên user là bản mới nhất
    const current = getState().auth.user;
    if (!current) return rejectWithValue("Not logged in");
    try {
      return await saveUser({ ...current, ...patch });
    } catch (e: any) {
      return rejectWithValue(e.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.user = action.payload;
        state.restoring = false;
      })
      .addCase(restoreSession.rejected, (state) => {
        state.restoring = false;
      })
      // login + register có cùng cách xử lý pending/fulfilled/rejected
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Login failed";
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Register failed";
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
      })
      // Cập nhật "lạc quan" (optimistic): đổi UI ngay, nếu API lỗi thì hoàn tác
      .addCase(updateUser.pending, (state, action) => {
        if (!state.user) return;
        if (!state.backup) state.backup = state.user;
        state.user = { ...state.user, ...action.meta.arg };
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.backup = null;
      })
      .addCase(updateUser.rejected, (state, action) => {
        if (state.backup) state.user = state.backup;
        state.backup = null;
        state.error = action.payload ?? "Update failed";
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
