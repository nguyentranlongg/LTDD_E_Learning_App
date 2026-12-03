import { NavigatorScreenParams } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

// Khai báo tham số (params) của từng màn hình để TypeScript kiểm tra khi navigate

export type TabParamList = {
  HomeTab: undefined;
  SearchTab: { category?: string } | undefined;
  MyCourseTab: undefined;
  AssistantTab: { courseId?: string } | undefined;
  ProfileTab: undefined;
};

export type CourseSort = "popular" | "rating" | "price" | "bestseller";

export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;
  CourseList: { title: string; category?: string; sort?: CourseSort };
  CourseDetail: { courseId: string };
  CourseLearning: { courseId: string };
  Cart: undefined;
  PaymentSuccess: { count: number };
  Wishlist: undefined;
  EditProfile: undefined;
};

export type RootScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, T>;

declare global {
  namespace ReactNavigation {
    // Cho phép useNavigation() biết toàn bộ danh sách màn hình
    interface RootParamList extends RootStackParamList {}
  }
}
