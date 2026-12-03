import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import SavedCourseCard from "./SavedCourseCard";
import { FadeInItem } from "../common/Animated";
import { EmptyView } from "../common/ScreenState";
import { Course } from "../../types";
import { useAppDispatch } from "../../store";
import { toggleWishlist } from "../../store/userActions";
import { useResponsive } from "../../hooks/useResponsive";

interface Props {
  courses: Course[];
  title?: string;
  limit?: number; // Profile chỉ hiện vài khóa, màn Wishlist hiện tất cả
  onSeeAll?: () => void;
}

export default function SavedCoursesSection({ courses, title = "Saved courses", limit, onSeeAll }: Props) {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { listColumns } = useResponsive();
  const shown = limit ? courses.slice(0, limit) : courses;

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{title}</Text>
        {onSeeAll && courses.length > shown.length && (
          <TouchableOpacity onPress={onSeeAll}>
            <Text style={styles.seeAll}>See all ({courses.length})</Text>
          </TouchableOpacity>
        )}
      </View>
      {shown.length === 0 && (
        <EmptyView icon="💔" title="No saved courses" message="Tap the heart on a course to save it here." />
      )}
      <View style={styles.grid}>
        {shown.map((course, index) => (
          <FadeInItem key={course.id} index={index} style={{ width: `${100 / listColumns}%`, padding: 6 }}>
            <SavedCourseCard
              course={course}
              onPress={() => navigation.navigate("CourseDetail", { courseId: course.id })}
              onRemove={() => dispatch(toggleWishlist(course.id))}
            />
          </FadeInItem>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },
  seeAll: {
    color: "#00BCD4",
    fontWeight: "600",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
  },
});
