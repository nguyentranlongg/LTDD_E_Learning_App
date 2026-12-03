import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Course } from "../../types";
import { getImageSource } from "../../utils/image";
import { totalDuration } from "../../utils/course";
import { HeartButton } from "../common/Animated";

interface Props {
  course: Course;
  isSaved: boolean;
  onToggleSave: () => void;
  imageHeight: number;
}

export default function CourseDetailHeader({ course, isSaved, onToggleSave, imageHeight }: Props) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  return (
    <View>
      <Image source={getImageSource(course.image)} style={[styles.image, { height: imageHeight }]} />

      {/* Nút quay lại + yêu thích nằm đè lên ảnh */}
      <TouchableOpacity style={[styles.circleButton, { top: insets.top + 8, left: 16 }]} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>
      <View style={[styles.circleButton, { top: insets.top + 8, right: 16 }]}>
        <HeartButton active={isSaved} onPress={onToggleSave} inactiveColor="#fff" />
      </View>

      <View style={styles.content}>
        <View style={styles.tagRow}>
          <Text style={styles.tag}>{course.category}</Text>
          <Text style={[styles.tag, styles.levelTag]}>{course.level}</Text>
          {course.isBestSeller && <Text style={[styles.tag, styles.bestTag]}>Best seller</Text>}
        </View>
        <Text style={styles.title}>{course.title}</Text>
        <Text style={styles.instructor}>by {course.instructor}</Text>
        <View style={styles.row}>
          <Ionicons name="star" size={16} color="#FFB800" />
          <Text style={styles.meta}>
            {course.rating} ({course.reviewCount} reviews)
          </Text>
          <Ionicons name="people" size={16} color="#0AA1DD" style={{ marginLeft: 12 }} />
          <Text style={styles.meta}>{course.students.toLocaleString()} students</Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="time-outline" size={16} color="#666" />
          <Text style={styles.meta}>
            {totalDuration(course)} · {course.lessons.length} lessons
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    resizeMode: "cover",
  },
  circleButton: {
    position: "absolute",
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    gap: 6,
  },
  tagRow: {
    flexDirection: "row",
    gap: 6,
  },
  tag: {
    fontSize: 11,
    fontWeight: "600",
    color: "#00BCD4",
    backgroundColor: "#E0F7FA",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    overflow: "hidden",
  },
  levelTag: {
    color: "#9C27B0",
    backgroundColor: "#F3E5F5",
  },
  bestTag: {
    color: "#E67E22",
    backgroundColor: "#FDEBD0",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
  },
  instructor: {
    fontSize: 14,
    color: "#666",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  meta: {
    marginLeft: 6,
    color: "#555",
    fontSize: 13,
  },
});
