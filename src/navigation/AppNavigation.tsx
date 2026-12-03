import { useEffect } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import SearchScreen from "../screens/SearchScreen";
import MyCourseScreen from "../screens/MyCourseCreen";
import AIChatScreen from "../screens/AIChatScreen";
import ProfileScreen from "../screens/ProfileScreen";
import CourseListScreen from "../screens/CourseListScreen";
import CourseDetailScreen from "../screens/CourseDetailScreen";
import CourseLearningScreen from "../screens/CourseLearningScreen";
import CartScreen from "../screens/CartScreen";
import PaymentSuccessScreen from "../screens/PaymentSuccessScreen";
import WishlistScreen from "../screens/WishlistScreen";
import EditProfileScreen from "../screens/EditProfileScreen";
import OnboardingScreen from "../screens/auth/OnboardingScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import { LoadingView } from "../components/common/ScreenState";

import { useAppDispatch, useAppSelector } from "../store";
import { restoreSession } from "../store/authSlice";
import { fetchCourses } from "../store/courseSlice";
import { RootStackParamList, TabParamList } from "./types";
import { colors } from "../theme/colors";

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const TAB_ICONS: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
  HomeTab: "home",
  SearchTab: "search",
  MyCourseTab: "folder",
  AssistantTab: "sparkles",
  ProfileTab: "person",
};

// 5 tab chính ở dưới màn hình
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarIcon: ({ color, size }) => <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: "Home" }} />
      <Tab.Screen name="SearchTab" component={SearchScreen} options={{ title: "Search" }} />
      <Tab.Screen name="MyCourseTab" component={MyCourseScreen} options={{ title: "My Course" }} />
      <Tab.Screen name="AssistantTab" component={AIChatScreen} options={{ title: "AI" }} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: "Profile" }} />
    </Tab.Navigator>
  );
}

// Navigator gốc: chưa đăng nhập -> nhóm màn Auth, đã đăng nhập -> Tabs + các màn chi tiết.
// Khi state.auth.user thay đổi (login/logout), React Navigation tự chuyển nhóm màn hình.
export default function AppNavigator() {
  const dispatch = useAppDispatch();
  const { user, restoring } = useAppSelector((s) => s.auth);
  const userId = user?.id;

  useEffect(() => {
    dispatch(restoreSession());
  }, []);

  // Đăng nhập xong thì tải danh sách khóa học
  useEffect(() => {
    if (userId) dispatch(fetchCourses());
  }, [userId]);

  if (restoring) return <LoadingView message="Starting..." />;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
      {user ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen name="CourseList" component={CourseListScreen} />
          <Stack.Screen name="CourseDetail" component={CourseDetailScreen} />
          <Stack.Screen name="CourseLearning" component={CourseLearningScreen} />
          <Stack.Screen name="Cart" component={CartScreen} />
          <Stack.Screen
            name="PaymentSuccess"
            component={PaymentSuccessScreen}
            options={{ animation: "fade", gestureEnabled: false }}
          />
          <Stack.Screen name="Wishlist" component={WishlistScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ animation: "slide_from_bottom" }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} options={{ animation: "fade" }} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
