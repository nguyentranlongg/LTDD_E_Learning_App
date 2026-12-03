import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native"
import { Course } from "../../types"
import { getImageSource } from "../../utils/image"
import { totalDuration } from "../../utils/course"
import { ProgressBar } from "../common/Animated"

interface CourseCardProps {
  course: Course
  progress: number
  onPress: () => void
}

export default function CourseCard({ course, progress, onPress }: CourseCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={getImageSource(course.image)} style={styles.courseImage} />
      <View style={styles.content}>
        <Text style={styles.courseTitle} numberOfLines={2}>
          {course.title}
        </Text>
        <Text style={styles.duration}>{totalDuration(course)}</Text>

        <View style={styles.progressContainer}>
          <ProgressBar progress={progress} />
          <Text style={[styles.progressText, progress === 100 && { color: "#2ECC71" }]}>
            {progress === 100 ? "Completed ✓" : `${progress}% Complete`}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#f0f0f0",
    flex: 1,
  },
  courseImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 12,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingRight: 12,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  duration: {
    fontSize: 13,
    color: "#999",
    marginBottom: 8,
  },
  progressContainer: {
    gap: 6,
  },
  progressText: {
    fontSize: 12,
    color: "#06B6D4",
    fontWeight: "500",
  },
})
