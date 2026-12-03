import { View, StyleSheet } from "react-native"
import CourseCard from "./CourseCard"
import { FadeInItem } from "../common/Animated"
import { Course } from "../../types"
import { useResponsive } from "../../hooks/useResponsive"

interface CourseListProps {
  items: { course: Course; progress: number }[]
  onCoursePress: (course: Course) => void
}

// Lưới khóa học: 1 cột trên phone, 2-3 cột khi xoay ngang / tablet
export default function CourseList({ items, onCoursePress }: CourseListProps) {
  const { listColumns } = useResponsive()

  return (
    <View style={styles.container}>
      {items.map(({ course, progress }, index) => (
        <FadeInItem key={course.id} index={index} style={{ width: `${100 / listColumns}%`, padding: 6 }}>
          <CourseCard course={course} progress={progress} onPress={() => onCoursePress(course)} />
        </FadeInItem>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
})
