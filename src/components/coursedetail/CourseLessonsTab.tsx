import { View, Text, StyleSheet } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { Lesson } from "../../types"

interface Props {
  lessons: Lesson[]
  unlocked: boolean // đã mua khóa học thì mở khóa toàn bộ bài
}

export default function CourseLessonsTab({ lessons, unlocked }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Course Lessons ({lessons.length})</Text>
      {lessons.map((lesson, index) => {
        // Bài đầu tiên luôn được xem trước miễn phí
        const open = unlocked || index === 0
        return (
          <View key={lesson.id} style={styles.lessonItem}>
            <Text style={styles.index}>{String(index + 1).padStart(2, "0")}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              <Text style={styles.lessonDuration}>
                {lesson.duration} mins{!unlocked && index === 0 ? " · Free preview" : ""}
              </Text>
            </View>
            <Ionicons
              name={open ? "play-circle" : "lock-closed"}
              size={22}
              color={open ? "#00BCD4" : "#bbb"}
            />
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
  },
  lessonItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  index: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ccc",
    width: 28,
  },
  lessonTitle: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  lessonDuration: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
})
