import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { YStack } from "tamagui";
import ScreenHeader from "../components/common/ScreenHeader";
import SavedCoursesSection from "../components/profile/SavedCoursesSection";
import { useAppSelector } from "../store";
import { selectWishlistCourses } from "../store/selectors";
import { colors } from "../theme/colors";

export default function WishlistScreen() {
  const courses = useAppSelector(selectWishlistCourses);
  const insets = useSafeAreaInsets();

  return (
    <YStack flex={1} bg={colors.white}>
      <ScreenHeader title="Wishlist" />
      <ScrollView contentContainerStyle={{ paddingTop: 16, paddingBottom: insets.bottom + 16 }}>
        <SavedCoursesSection courses={courses} title={`${courses.length} saved course${courses.length === 1 ? "" : "s"}`} />
      </ScrollView>
    </YStack>
  );
}
