import { View, Text, StyleSheet, Image } from "react-native"
import { Course } from "../../types"
import { getImageSource } from "../../utils/image"

const BENEFITS = ["Lifetime access", "Learn at your own pace", "Certificate of completion", "AI study assistant"]

export default function CourseOverviewTab({ course }: { course: Course }) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>About this Course</Text>
      <Text style={styles.text}>{course.description}</Text>

      <Text style={styles.sectionTitle}>What you get</Text>
      {BENEFITS.map((b) => (
        <Text key={b} style={styles.text}>
          ✅ {b}
        </Text>
      ))}

      <Text style={styles.sectionTitle}>Instructor</Text>
      <View style={styles.instructorRow}>
        <Image source={getImageSource(course.instructorAvatar)} style={styles.avatar} />
        <View>
          <Text style={styles.instructorName}>{course.instructor}</Text>
          <Text style={styles.text}>{course.category} expert</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginTop: 6,
  },
  text: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  instructorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  instructorName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
})
