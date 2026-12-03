import { useWindowDimensions } from "react-native";

// Hook responsive: tính lại mỗi khi xoay màn hình hoặc chạy trên tablet/iPad,
// vì useWindowDimensions sẽ trả về kích thước mới và component render lại.
export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isTablet = Math.min(width, height) >= 600;

  // Số cột cho lưới thẻ khóa học nhỏ (dạng dọc)
  const gridColumns = width >= 1200 ? 5 : width >= 900 ? 4 : width >= 600 ? 3 : 2;
  // Số cột cho thẻ dạng ngang (ảnh bên trái, chữ bên phải)
  const listColumns = width >= 1000 ? 3 : width >= 650 ? 2 : 1;
  // Độ rộng tối đa của form (Login, Register...) để không bị kéo giãn trên tablet
  const formMaxWidth = 480;

  return { width, height, isLandscape, isTablet, gridColumns, listColumns, formMaxWidth };
}
