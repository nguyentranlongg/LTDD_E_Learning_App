import { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import Animated, { FadeIn, LinearTransition } from "react-native-reanimated"
import { Lesson } from "../../types"

interface Props {
  lessons: Lesson[]
  completed: string[]
  onToggle: (lessonId: string) => void
}

// Danh sách bài học: bấm vào để mở nội dung, bấm vòng tròn để đánh dấu hoàn thành
export default function CourseLessonsTab({ lessons, completed, onToggle }: Props) {
  const firstUnfinished = lessons.find((l) => !completed.includes(l.id))?.id ?? null
  const [openId, setOpenId] = useState<string | null>(firstUnfinished)

  return (
    <View style={styles.container}>
      {lessons.map((lesson, index) => {
        const done = completed.includes(lesson.id)
        const open = openId === lesson.id
        return (
          // LinearTransition: các bài phía dưới trượt mượt khi một bài mở rộng ra
          <Animated.View key={lesson.id} layout={LinearTransition} style={[styles.item, open && styles.itemOpen]}>
            <TouchableOpacity style={styles.row} onPress={() => setOpenId(open ? null : lesson.id)}>
              <TouchableOpacity onPress={() => onToggle(lesson.id)} hitSlop={8}>
                <Ionicons
                  name={done ? "checkmark-circle" : "ellipse-outline"}
                  size={26}
                  color={done ? "#2ECC71" : "#ccc"}
                />
              </TouchableOpacity>
              <View style={{ flex: 1 }}>
                <Text style={[styles.title, done && styles.titleDone]}>
                  {index + 1}. {lesson.title}
                </Text>
                <Text style={styles.duration}>{lesson.duration} mins</Text>
              </View>
              <Ionicons name={open ? "chevron-up" : "chevron-down"} size={20} color="#999" />
            </TouchableOpacity>

            {open && (
              <Animated.View entering={FadeIn.duration(300)} style={styles.body}>
                <View style={styles.videoBox}>
                  <Ionicons name="play-circle" size={48} color="#fff" />
                  <Text style={styles.videoText}>Video lesson · {lesson.duration} mins</Text>
                </View>
                <Text style={styles.content}>{lesson.content}</Text>
                <TouchableOpacity
                  style={[styles.doneButton, done && styles.undoButton]}
                  onPress={() => onToggle(lesson.id)}
                >
                  <Text style={[styles.doneText, done && styles.undoText]}>
                    {done ? "Mark as not done" : "Mark as completed"}
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            )}
          </Animated.View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  item: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  itemOpen: { borderColor: "#00BCD4" },
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  title: { fontSize: 15, fontWeight: "600", color: "#333" },
  titleDone: { color: "#999" },
  duration: { fontSize: 12, color: "#999", marginTop: 2 },
  body: { paddingHorizontal: 14, paddingBottom: 14, gap: 12 },
  videoBox: {
    height: 160,
    borderRadius: 10,
    backgroundColor: "#263238",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  videoText: { color: "#cfd8dc", fontSize: 12 },
  content: { fontSize: 14, lineHeight: 21, color: "#555" },
  doneButton: {
    backgroundColor: "#00BCD4",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
  undoButton: { backgroundColor: "#f0f0f0" },
  doneText: { color: "#fff", fontWeight: "600" },
  undoText: { color: "#666" },
})
