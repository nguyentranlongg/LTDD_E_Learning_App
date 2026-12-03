# LTDD_E-Learning-App

Ứng dụng học trực tuyến viết bằng **Expo (React Native + TypeScript)**: xem khóa học, tìm kiếm, mua khóa học, học theo bài và theo dõi tiến độ, đánh giá khóa học, kèm **trợ lý học tập AI (Google Gemini)**.

## Công nghệ

| Yêu cầu đề bài | Cách làm trong project |
|---|---|
| Expo project | Expo SDK 58 (React Native 0.88), TypeScript |
| Backend | **MockAPI.io**, 2 resource: `courses`, `users` |
| Axios | `src/api/client.ts` (instance + interceptor), `courseApi.ts`, `userApi.ts`, `geminiApi.ts` |
| Redux Toolkit | `src/store/`: 3 slice `auth`, `courses`, `chat` + `createAsyncThunk` gọi API |
| AI basic | Chatbot Gemini (`AIChatScreen`), gợi ý khóa học từ đúng danh mục của app, hỏi đáp theo khóa đang học |
| TamaGUI | `tamagui.config.ts`. Các màn Login, Register, Onboarding, Cart, PaymentSuccess, EditProfile, AI Chat, Wishlist, CourseList, Profile menu và các component chung (`FormField`, `ScreenHeader`, `ScreenState`, `FilterPanel`) |
| Animation | Reanimated: list xuất hiện so le, tim "nảy", thanh tiến độ chạy, chấm onboarding, dấu tích thanh toán, chấm "đang gõ" của AI, xóa khỏi giỏ trượt ra |
| Responsive | `src/hooks/useResponsive.ts` + `orientation: "default"`: số cột tự đổi theo bề ngang (phone 1–2 cột, tablet/ngang 3–6 cột), form giới hạn 480px |
| Chạy trên máy thật | Expo Go hoặc file APK build bằng EAS |
| Build & phân phối | `eas.json`, profile `preview` build ra APK, chia sẻ bằng link |

## Chức năng (14 chức năng, 15 màn hình)

1. **Onboarding**: 3 trang giới thiệu, chấm chỉ trang có animation
2. **Đăng nhập / Đăng ký**: kiểm tra dữ liệu form, nhớ phiên đăng nhập (AsyncStorage)
3. **Trang chủ**: danh mục, khóa phổ biến, gợi ý theo sở thích, giảng viên nổi bật, kéo để tải lại
4. **Tìm kiếm**: theo tên / giảng viên, lọc theo danh mục, sắp xếp theo độ phổ biến, điểm, giá
5. **Danh sách khóa học** theo danh mục hoặc "View more" (dạng lưới)
6. **Chi tiết khóa học**: tổng quan, danh sách bài, đánh giá
7. **Yêu thích** (wishlist)
8. **Giỏ hàng + thanh toán** (giả lập), màn **thanh toán thành công**
9. **Khóa học của tôi**: tab Tất cả / Đang học / Hoàn thành
10. **Học bài**: mở bài, đánh dấu hoàn thành, tiến độ % lưu lên API
11. **Viết đánh giá**: chỉ khi đã mua khóa học, cập nhật điểm trung bình (PUT `/courses/:id`)
12. **Trợ lý AI**: chat với Gemini, câu hỏi gợi ý, hỏi về khóa đang học (nút ✨ trong màn học)
13. **Hồ sơ cá nhân**: thống kê, khóa đã lưu, đăng xuất
14. **Sửa hồ sơ**: đổi tên, chức danh, ảnh đại diện, mật khẩu

## Cài đặt và chạy

### 1. Cài thư viện

```bash
npm install
```

### 2. Tạo backend trên MockAPI (làm 1 lần)

1. Đăng nhập https://mockapi.io và tạo một **project** mới.
2. Trong project, tạo 2 resource tên đúng là **`courses`** và **`users`** (không cần thêm field, MockAPI lưu nguyên JSON gửi lên).
3. Copy URL của project, có dạng `https://xxxxxxxx.mockapi.io/api/v1`.
4. Đẩy dữ liệu mẫu (14 khóa học + 1 tài khoản demo):

```bash
npm run seed -- https://xxxxxxxx.mockapi.io/api/v1
# chạy lại và xóa dữ liệu cũ: npm run seed -- <URL> --reset
```

### 3. Tạo file `.env`

```bash
cp .env.example .env
```

Điền `EXPO_PUBLIC_API_URL` (URL MockAPI ở trên) và `EXPO_PUBLIC_GEMINI_API_KEY` (lấy miễn phí tại https://aistudio.google.com/apikey).
File `.env` đã nằm trong `.gitignore`, **không đẩy key lên GitHub**.

### 4. Chạy app

```bash
npx expo start -c
```

Quét mã QR bằng **Expo Go** trên điện thoại (cùng mạng Wi-Fi với máy tính), hoặc nhấn `w` để mở trên trình duyệt.

Tài khoản demo: **demo@elearning.com / 123456**

## Build APK và chia sẻ qua internet (EAS)

```bash
npm install -g eas-cli
eas login
eas init                        # gắn project với tài khoản Expo (làm 1 lần)

# .env không được upload khi build, nên khai báo biến môi trường trên EAS:
eas env:set --environment preview --name EXPO_PUBLIC_API_URL --value https://xxxxxxxx.mockapi.io/api/v1 --visibility plaintext
eas env:set --environment preview --name EXPO_PUBLIC_GEMINI_API_KEY --value <key> --visibility sensitive

eas build -p android --profile preview
```

Build xong, EAS trả về **link tải APK**. Gửi link hoặc mã QR cho người khác để cài lên máy Android.

## Cấu trúc thư mục

```
App.tsx                 Bọc Provider: Redux -> Tamagui -> SafeArea -> Navigation
tamagui.config.ts       Cấu hình Tamagui
scripts/                Dữ liệu mẫu + script đẩy lên MockAPI
src/
  api/                  Gọi API bằng Axios (MockAPI + Gemini)
  store/                Redux Toolkit: slices, thunks (userActions), selectors
  navigation/           Stack gốc (Auth / Main) + 5 tab, kiểu params
  screens/              15 màn hình (auth/ là nhóm chưa đăng nhập)
  components/           Component theo từng màn + common/ dùng chung
  hooks/useResponsive   Tính số cột theo kích thước màn hình
  utils/                Ảnh, giá, tiến độ, lọc, kiểm tra form
  types/                Kiểu dữ liệu Course, User, ...
```

## Luồng dữ liệu (để giải thích khi chấm)

Ví dụ khi bấm **"Mark as completed"** trong màn học:

1. Màn hình gọi `dispatch(toggleLessonComplete(courseId, lessonId))` (`store/userActions.ts`).
2. Thunk này tính mảng `enrolled` mới rồi gọi `updateUser({ enrolled })` (`store/authSlice.ts`).
3. `updateUser.pending`: reducer cập nhật state ngay (optimistic update), nên UI đổi tức thì.
4. Thunk gọi `saveUser()` → Axios `PUT /users/:id` lên MockAPI.
5. `fulfilled`: lưu dữ liệu server trả về. `rejected`: khôi phục bản cũ (`backup`).
6. Các màn đọc dữ liệu qua `useAppSelector(selectMyCourses)` nên tự render lại, tiến độ % đổi ở cả My Courses và Profile.

**Đăng nhập:** MockAPI không có xác thực thật, nên app gọi `GET /users?email=...` rồi so mật khẩu ở phía app. Cách này chỉ để demo, app thật phải xác thực ở server.

**Gemini:** key được nhúng vào app (biến `EXPO_PUBLIC_`), vẫn có thể bị lộ khi người khác giải nén APK. Với bài tập lớn thì chấp nhận được. App thật nên gọi AI qua server riêng.
