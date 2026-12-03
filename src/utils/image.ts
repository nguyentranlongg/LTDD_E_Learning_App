import { ImageSourcePropType } from "react-native";

// API chỉ lưu được chuỗi, không lưu được require().
// Vì vậy dữ liệu lưu "key" của ảnh, hàm dưới đây đổi key -> ảnh trong thư mục assets.
// Nếu không phải key mà là URL (http...) thì tải ảnh từ internet.
const localImages: Record<string, ImageSourcePropType> = {
  "php-course": require("../../assets/php-course.png"),
  "python-course": require("../../assets/python-course.png"),
  "website-design": require("../../assets/website-design.png"),
  "ux-research": require("../../assets/ux-research.png"),
  "digital-portrait": require("../../assets/digital-portrait.png"),
  "workspace-decor": require("../../assets/workspace-decor.png"),
  "packaging-design": require("../../assets/packaging-design.png"),
  "ux-foundation-course": require("../../assets/ux-foundation-course.jpg"),
  "creative-art-design-course": require("../../assets/creative-art-design-course.jpg"),
  "palettes-app-course": require("../../assets/palettes-app-course.jpg"),
  "typography-ui-design-course": require("../../assets/typography-ui-design-course.jpg"),
  "teacher-avatar": require("../../assets/teacher-avatar.png"),
  "professional-woman-portrait": require("../../assets/professional-woman-portrait.png"),
  "promo-person": require("../../assets/promo-person.png"),
};

const fallback = require("../../assets/workspace-with-keyboard-and-laptop.png");

export function getImageSource(image?: string): ImageSourcePropType {
  if (!image) return fallback;
  if (localImages[image]) return localImages[image];
  if (image.startsWith("http")) return { uri: image };
  return fallback;
}
